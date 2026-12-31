-- Opinion publishing system.
-- Run once in the Supabase SQL editor (or with `supabase db push`).
-- Creates new objects only: it does not change or remove existing data.

create schema if not exists private;

-- ---------------------------------------------------------------------------
-- Administrators. Having a login is not enough: the user must be listed here.
-- ---------------------------------------------------------------------------
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

grant usage on schema private to anon, authenticated;
revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Author profile. The check on id guarantees there is only ever one row.
-- ---------------------------------------------------------------------------
create table public.author_profile (
  id smallint primary key default 1 check (id = 1),
  name text not null check (char_length(trim(name)) between 1 and 80),
  designation text not null default '' check (char_length(designation) <= 160),
  biography text not null default '' check (char_length(biography) <= 600),
  full_biography text not null default '' check (char_length(full_biography) <= 6000),
  avatar text,
  updated_at timestamptz not null default now()
);

insert into public.author_profile (id, name, designation, biography, full_biography)
values (
  1,
  'Tayyab Awan',
  'Columnist | Political Analyst | Academic Writer | Educator',
  'Tayyab Awan is an academic professional and independent columnist holding dual Master''s degrees in History and Political Science. His writings explore Pakistan''s political history, constitutional development, democracy, governance, public administration, and international affairs.',
  'Tayyab Awan is an academic professional, columnist, and political affairs writer with a strong academic foundation in History and Political Science. Holding dual Master''s degrees from the University of Sargodha and bringing 3.5 years of teaching experience, he combines academic knowledge with critical analysis, historical research, and an informed understanding of Pakistan''s political and institutional landscape.'
)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(trim(name)) between 1 and 60),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_at timestamptz not null default now()
);

insert into public.categories (name, slug) values
  ('Politics', 'politics'),
  ('Pakistan Affairs', 'pakistan-affairs'),
  ('History', 'history'),
  ('Constitution', 'constitution'),
  ('Democracy', 'democracy'),
  ('Governance', 'governance'),
  ('Economy', 'economy'),
  ('International Relations', 'international-relations'),
  ('Education', 'education'),
  ('Social Issues', 'social-issues'),
  ('Opinion', 'opinion'),
  ('Other', 'other')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- Opinions. Each article stores its own author name and picture. An empty
-- author_image means "use the picture from author_profile". Scheduled articles
-- are published rows whose published_at is in the future; the access rules hide
-- them until then.
-- ---------------------------------------------------------------------------
create table public.opinions (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 1 and 180),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  author_name text not null check (char_length(trim(author_name)) between 1 and 80),
  author_image text,
  excerpt text not null default '' check (char_length(excerpt) <= 400),
  content jsonb not null default '{"type":"doc","content":[]}'::jsonb,
  search_text text not null default '',
  featured_image text,
  image_caption text not null default '' check (char_length(image_caption) <= 300),
  image_credit text not null default '' check (char_length(image_credit) <= 150),
  category_id uuid references public.categories (id) on delete restrict,
  status text not null default 'draft' check (status in ('draft', 'published')),
  archived boolean not null default false,
  featured boolean not null default false,
  seo_title text not null default '' check (char_length(seo_title) <= 120),
  meta_description text not null default '' check (char_length(meta_description) <= 320),
  social_image text,
  images text[] not null default '{}',
  reading_time integer not null default 1 check (reading_time > 0),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status = 'draft' or published_at is not null)
);

create index opinions_listing_idx on public.opinions (archived, status, published_at desc);
create index opinions_category_idx on public.opinions (category_id);
create index opinions_updated_idx on public.opinions (updated_at desc);

-- Publication date policy, enforced for every write:
--   * set when an article first goes public, then kept when it is edited,
--     archived, restored, or unpublished and published again;
--   * replaced with the current time only by republish_opinion() below;
--   * a future date (scheduled) can still be changed, and is cleared if the
--     article goes back to draft before it was ever public.
-- The address (slug) is fixed at the same moment, so shared links keep working.
create function private.opinions_before_write() returns trigger
language plpgsql set search_path = ''
as $$
declare
  was_public boolean := false;
  republishing boolean := coalesce(current_setting('app.republish', true), '') = 'on';
begin
  if tg_op = 'UPDATE' then
    was_public := old.published_at is not null and old.published_at <= now();
    new.id := old.id;
    new.created_at := old.created_at;
  end if;

  if was_public then
    new.slug := old.slug;
    new.published_at := case when republishing then now() else old.published_at end;
  elsif new.status = 'draft' then
    new.published_at := null;
  elsif new.published_at is null or new.published_at < now() then
    new.published_at := now();
  end if;

  new.updated_at := now();
  return new;
end;
$$;

create trigger opinions_before_write
before insert or update on public.opinions
for each row execute function private.opinions_before_write();

-- The one way to give an article a new publication date. It runs with the
-- caller's own rights, so the access rules below still decide who may do it.
create function public.republish_opinion(opinion_id uuid) returns boolean
language plpgsql security invoker set search_path = ''
as $$
declare
  changed boolean;
begin
  perform set_config('app.republish', 'on', true);
  update public.opinions
    set status = 'published', published_at = now()
    where id = opinion_id;
  changed := found;
  perform set_config('app.republish', 'off', true);
  return changed;
end;
$$;

revoke all on function public.republish_opinion(uuid) from public, anon;
grant execute on function public.republish_opinion(uuid) to authenticated;

create function private.touch_updated_at() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger author_profile_touch
before update on public.author_profile
for each row execute function private.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Access rules
-- ---------------------------------------------------------------------------
alter table public.admins enable row level security;
alter table public.author_profile enable row level security;
alter table public.categories enable row level security;
alter table public.opinions enable row level security;

revoke all on public.admins, public.author_profile, public.categories, public.opinions
  from anon, authenticated;
grant select on public.author_profile, public.categories, public.opinions to anon;
grant select on public.admins to authenticated;
grant select, update on public.author_profile to authenticated;
grant select, insert, update, delete on public.categories, public.opinions to authenticated;

create policy "Users can see their own admin record" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

create policy "Anyone can read the author profile" on public.author_profile
  for select to anon, authenticated using (true);
create policy "Admins can edit the author profile" on public.author_profile
  for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

create policy "Anyone can read categories" on public.categories
  for select to anon, authenticated using (true);
create policy "Admins can add categories" on public.categories
  for insert to authenticated with check ((select private.is_admin()));
create policy "Admins can edit categories" on public.categories
  for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admins can delete categories" on public.categories
  for delete to authenticated using ((select private.is_admin()));

create policy "Anyone can read published opinions" on public.opinions
  for select to anon, authenticated
  using (status = 'published' and published_at <= now());
create policy "Admins can read all opinions" on public.opinions
  for select to authenticated using ((select private.is_admin()));
create policy "Admins can add opinions" on public.opinions
  for insert to authenticated with check ((select private.is_admin()));
create policy "Admins can edit opinions" on public.opinions
  for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admins can delete opinions" on public.opinions
  for delete to authenticated using ((select private.is_admin()));

-- ---------------------------------------------------------------------------
-- Image storage: public to view, admins only to change.
-- Size and file type are enforced by the bucket itself.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "Admins can list media" on storage.objects
  for select to authenticated
  using (bucket_id = 'media' and (select private.is_admin()));
create policy "Admins can upload media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'media' and (select private.is_admin()));
create policy "Admins can delete media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'media' and (select private.is_admin()));
