# Tayyab Awan: website

Next.js, React, TypeScript and Tailwind CSS.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to change things

- `app/data/site.ts`: name, email, phone, social links, FAQs.
- `app/data/archive.ts`: topics and their pictures.
- `app/data/archive-index.json`: title, date, topic and summary of each column.
- `app/data/archive-content.json`: full text of each column.
- `app/components`: the page sections.

To remove a column, delete its entry from `columns-index.json`.

New articles are written in the admin portal and stored in Supabase: see
`ADMIN-SETUP.md`.
Set `NEXT_PUBLIC_SITE_URL` to the live address when hosting anywhere other than Vercel.
