-- The Archive is managed in the admin portal too. This adds what the earlier
-- columns need; supabase/seed/import-archive-columns.sql then copies them in.

alter table public.opinions
  add column word_count integer not null default 0 check (word_count >= 0);

insert into public.categories (name, slug) values
  ('Parties & Leaders', 'parties-leaders'),
  ('Civil-Military Relations', 'civil-military-relations'),
  ('Provinces & Federalism', 'provinces-federalism')
on conflict do nothing;
