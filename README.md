# Tayyab Awan: website

Next.js, React, TypeScript and Tailwind CSS.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to change things

- `app/data/site.ts`: name, email, phone, social links, FAQs.
- `app/data/columns.ts`: the eight topics, their pictures, and which categories belong to them.
- `app/components`: the page sections.

All articles, on the Opinion page and in the Archive, are managed in the admin
portal at `/admin` and stored in Supabase: see `ADMIN-SETUP.md`.
Set `NEXT_PUBLIC_SITE_URL` to the live address when hosting anywhere other than Vercel.
