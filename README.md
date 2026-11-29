# Incident Archive

A searchable archive of publicly documented controversies involving public figures (cinema, interviews, public statements), where every entry must carry at least two verifiable sources.

Stack: Next.js 15 (App Router), Tailwind CSS v4, Supabase (PostgreSQL).

## Editorial safeguards built in
- Entries are drafts until published; the public only sees published rows (Row Level Security).
- At least two distinct source URLs, and at least one that is not a bare screenshot, enforced in the server action and again in the database function `create_incident`.
- Each entry has fields for status, dispute notes, the person's own response, and censor-board action.
- Wording is "alleged"; summaries should be neutral and factual.

## Setup
1. `npm install`
2. Create a Supabase project and run `supabase/schema.sql` in the SQL Editor.
3. `cp .env.example .env.local` and fill in your Supabase URL, anon key, service-role key, an admin password, and a session secret (`openssl rand -hex 32`).
4. `npm run dev`, open http://localhost:3000, log in at `/admin/login`.

## Deploy
Deploy to Vercel with the same environment variables. Never expose `SUPABASE_SERVICE_ROLE_KEY` as `NEXT_PUBLIC_*`.

## Before going public
- Host screenshots in a Supabase Storage bucket and always add an archive.org / archive.ph copy.
- Add rate limiting or Supabase Auth for the admin area.
- Publish written inclusion criteria and a correction/takedown contact; get legal review (defamation exposure).
