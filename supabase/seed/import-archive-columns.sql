-- Copies articles from archive-columns.json (the 92 earlier columns),
-- archive-2026-10-11.json or archive-2026-10-05.json (12 and 11 more from October
-- and November 2026) into the Archive
-- with their original dates. Running it again adds nothing: existing addresses are
-- skipped. Put the file's text in place of :'columns'.
--
-- The trigger is off for this one step because it would replace a past
-- publication date with the current time.
begin;
alter table public.opinions disable trigger opinions_before_write;

insert into public.opinions
  (title, slug, author_name, excerpt, content, search_text, category_id, status, archived,
   featured, reading_time, word_count, featured_image, image_caption, published_at, created_at, updated_at)
select c->>'title', c->>'slug', 'Tayyab Awan', c->>'excerpt', c->'content', c->>'search_text',
  (select id from public.categories where slug = c->>'category'), 'published', true,
  (c->>'featured')::boolean, (c->>'reading_time')::int, (c->>'word_count')::int,
  c->>'image', coalesce(c->>'caption', ''), d, d, d
from jsonb_array_elements(:'columns'::jsonb) c
cross join lateral (select ((c->>'date') || ' 00:00:00+05')::timestamptz as d) dates
on conflict (slug) do nothing;

alter table public.opinions enable trigger opinions_before_write;
commit;
