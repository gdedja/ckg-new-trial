# Manual / smoke tests

These scripts hit **Supabase directly** (same Auth API the Next.js app uses). They do not start the Next.js server.

## Auth: `signUp` + `signIn`

1. In `.env.local`, set:

   - `NEXT_PUBLIC_SUPABASE_URL` — from Supabase **Project Settings → API → Project URL** (must be your real host, e.g. `https://abcd1234.supabase.co`, **not** `your-project.supabase.co` from the template).
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — the **anon public** key from the same page (long string, **not** `your-anon-key`).
   - `TEST_AUTH_EMAIL` — a real address you control (Gmail + aliases works, e.g. `you@gmail.com`)
   - `TEST_AUTH_PASSWORD` — at least 8 characters (use a **test-only** password)

2. From the repo root:

   ```bash
   npm run test:auth
   ```

The script derives a **unique** address from `TEST_AUTH_EMAIL` (e.g. `you+ops-triage-173…@gmail.com`) so each run creates a new user and then logs in.

### Email confirmation

If Supabase is set to **require email confirmation**, `signIn` may fail until you click the link in the inbox for that run’s generated address. Either:

- Turn off “Confirm email” for local dev (Supabase Dashboard → Authentication → Providers → Email), or  
- Run the script once, confirm the email, then run again (new `+ops-triage-…` address = new confirmation).

### Node version

`npm run test:auth` uses `node --env-file=.env.local`, which needs **Node 20.6+**.
