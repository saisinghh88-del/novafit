# NovaFit

Fitness website built with React, TypeScript, Tailwind CSS, Lucide icons and Supabase (PostgreSQL + Auth).

## Setup

1. **Create a Supabase project** at supabase.com.
2. **Run the schema:** open *SQL Editor*, paste `supabase/migrations/001_novafit_schema.sql` and run it. It creates `profiles`, `memberships`, `workout_programs` and `contact_messages` with constraints, Row Level Security policies, a signup trigger that creates each profile, and seed data.
3. **Add credentials:** copy `.env.example` to `.env` and fill in *Project Settings → API* values (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`). Only the public anon key belongs in the frontend; never put the service-role key here.
4. **Auth settings:** under *Authentication → URL Configuration* set the Site URL (and your deployed URL as a redirect). Email confirmation is supported: if it is on, users see a "check your email" screen after signing up.
5. **Run:**
   ```bash
   npm install
   npm run dev        # http://localhost:5173
   npm run build      # type-check + production build into dist/
   ```

## Deploy
Vercel or Netlify: import the repo, set the two `VITE_` env vars, build command `npm run build`, output `dist`. `vercel.json` and `public/_redirects` handle SPA routing.

## Structure
```
src/
  components/   Navbar, Footer, Button, ProgramCard, States (loading/error/empty), ...
  context/      AuthContext (Supabase Auth + profile)
  hooks/        useQuery, useCatalog (programs, memberships), useReveal
  lib/          supabase client, site settings (contact details, social links)
  pages/        Home, Programs, Nutrition, Membership, Contact, Auth, Account
  data/         Static nutrition and testimonial content
supabase/migrations/   SQL schema, RLS, seed data
```

## Before launch
- Edit contact details and social links in `src/lib/site.ts`.
- Replace the sample testimonials in `src/data/content.ts` with real ones.
- Nutrition plans and tips are static content in `src/data/content.ts` (no table was requested for them).
- Membership selection saves the chosen plan to the user's profile. No payment provider is connected, so nobody is charged.
- Contact messages are stored in `contact_messages`; read them in the Supabase dashboard (anonymous visitors can insert but not read).
