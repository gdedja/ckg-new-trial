# Ops Triage

Internal **operations triage** console built for the CGK AI-first developer trial: a responsive request queue, an authenticated dashboard, create/edit flows, search & filters, per-request **notes** and **history**, and a small **triage helper** (rules-based — see [`AI_WORKFLOW.md`](./AI_WORKFLOW.md)).

**Live app:** https://cgk-dev-trial.vercel.app

## Stack

- **Next.js** (App Router) deployed on **Vercel**
- **Supabase** — Postgres + Auth, with **Row-Level Security** on `requests`, `request_notes`, and `request_events`
- **Tailwind CSS** + **shadcn/ui** components

## Features

- **Public home page** that explains the app in one screen with a sign-in / sign-up call to action.
- **Authenticated dashboard** that is not visible to signed-out visitors.
- **Request queue** showing title, requester, category, priority, status, created date, owner (plus SLA).
- **Create requests** from a dialog on the dashboard.
- **Inline editing** of priority and status straight from the queue.
- **Search and filters** for status, priority, and category.
- **Request detail view** with description, a notes thread, and an automatic history/audit trail.
- **Triage helper** — a deterministic rules engine that suggests next actions.
- **Responsive** layout for desktop and mobile.

## Environment variables

Set these locally in `.env.local` and in the Vercel project:

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon (publishable) key |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Public site URL, e.g. `https://cgk-dev-trial.vercel.app` (no trailing slash). Used to build email confirmation links. |

The app only uses the **public** Supabase keys in the browser. Never put the service role key in `NEXT_PUBLIC_*` or client bundles.

If the keys are missing, the home page shows setup instructions and `/dashboard` redirects with a `setup=supabase` hint.

## Authentication

Access control is enforced in depth:

- **Middleware** (`lib/supabase/middleware.ts`) refreshes the session cookie and redirects unauthenticated users away from `/dashboard` to `/login?next=…`.
- **Dashboard layout** (`app/dashboard/layout.tsx`) is `force-dynamic` and re-checks the session server-side.
- **Server actions** (`app/actions/requests.ts`) call `getUser()` and redirect to `/login` if there is no session, so mutations are guarded even outside route protection.
- **RLS**: migrations grant the `authenticated` role read/write on the triage tables.

**Email confirmation** uses the `token_hash` + `verifyOtp` flow (`app/auth/confirm/route.ts`), which works across devices and browsers (avoids the PKCE code-verifier limitation of the pure `code` exchange in `app/auth/callback/route.ts`).

> For reliable confirmation emails, configure **custom SMTP** in Supabase (Authentication → Emails → SMTP). The built-in sender is rate-limited and intended for testing only. Update the **Confirm signup** email template link to:
> `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/dashboard`

## Database migrations

Apply the SQL in `supabase/migrations/` to your Supabase project (SQL editor or CLI), in filename order:

1. Base `requests` table.
2. `20250522130000_cgk_trial_extend.sql` — adds `requester`, `category`, `owner`, `description`, and `sla` on `requests`; creates `request_notes` and `request_events`; attaches RLS.
3. `20250522140000_requests_add_sla.sql` — no-op if `sla` already exists; patch for older installs.

If the dashboard shows a schema error, run the migrations above and confirm RLS allows your authenticated users.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign up or sign in, then use the dashboard queue: create requests, filter, edit priority/status inline, and open a row for detail, notes, and history.

```bash
npm run build   # production build + type-check
npm run lint    # ESLint
```

## Deploy (Vercel)

1. Create a Vercel project from this repo.
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL`.
3. In Supabase → **Authentication → URL Configuration**, set the **Site URL** to your Vercel URL and add `https://<your-app>/auth/confirm` (and `/auth/callback`) to **Redirect URLs**.
4. Configure custom SMTP (see Authentication above) for confirmation emails.

## Project structure

```
app/
  page.tsx                      # public home page
  login/  signup/               # auth pages + forms
  auth/callback/  auth/confirm/ # auth route handlers (PKCE + token_hash)
  dashboard/                    # protected layout, queue, request detail
  actions/                      # server actions (auth, request mutations)
components/
  dashboard/                    # queue, dialogs, inline selects, note form
  ui/                           # shadcn/ui primitives
lib/
  supabase/                     # browser/server/middleware clients, config, types
  data/  triage/  types/        # data access, rules engine, domain types
supabase/migrations/            # SQL schema + RLS
```

## Related docs

- [`AI_WORKFLOW.md`](./AI_WORKFLOW.md) — triage helper choice, data flow, LLM upgrade path, and safety checklist.
- [`SUBMISSION.md`](./SUBMISSION.md) — submission notes mapped to the evaluation rubric.
