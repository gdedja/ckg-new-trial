# Ops Triage — Submission

Internal operations triage console built for the CGK AI-first developer trial.

- **Live app:** https://cgk-dev-trial.vercel.app
- **Stack:** Next.js (App Router) on Vercel · Supabase (Postgres + Auth + RLS) · Tailwind + shadcn/ui

---

## 1. Deployed app

The app is deployed on Vercel and loads at the URL above. The main workflow runs end to end:

1. **Public home page** explains the app in one screen with a clear sign-in / sign-up call to action.
2. **Sign up / sign in** with email + password (Supabase Auth).
3. **Dashboard queue** lists requests with title, requester, category, priority, status, created date, owner (plus SLA).
4. **Create a request** via the "New request" dialog.
5. **Edit priority and status inline** directly from the queue.
6. **Search and filter** by status, priority, and category.
7. **Open a request** to see the detail view: description, notes thread, history (audit trail), and the triage helper.
8. **Sign out** returns to the login screen and re-protects the dashboard.

**Environment configuration (Vercel):**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL=https://cgk-dev-trial.vercel.app`

Email confirmation is delivered via custom SMTP (Brevo) configured in Supabase, so confirmation links are sent reliably rather than via Supabase's rate-limited built-in sender.

---

## 2. Authentication

A reviewer can sign in and reach the protected pages.

**To review:**
- Visit https://cgk-dev-trial.vercel.app and either sign up with a fresh email, or use the demo account below.
- Demo account: `<DEMO_EMAIL>` / `<DEMO_PASSWORD>`  *(fill this in)*

**How access control is enforced (defense in depth):**
- **Middleware** (`lib/supabase/middleware.ts`) refreshes the session cookie and redirects unauthenticated users away from `/dashboard` to `/login?next=…`.
- **Dashboard layout** (`app/dashboard/layout.tsx`) is `force-dynamic` and re-checks the session server-side.
- **Server actions** (`app/actions/requests.ts`) call `getUser()` and redirect to `/login` if there is no session, so data mutations are guarded even outside route protection.
- **Row-Level Security** on `requests`, `request_notes`, and `request_events` restricts read/write to the `authenticated` role.
- **Email confirmation** uses the `token_hash` + `verifyOtp` flow (`app/auth/confirm/route.ts`), which works across devices/browsers (avoids the PKCE code-verifier limitation of the pure `code` exchange).

---

## 3. Repo quality

- **README.md** — stack, environment variables, auth model, database migrations, local dev, and deploy steps.
- **AI_WORKFLOW.md** — triage-helper design choice, data flow, how to swap in an LLM later, and a safety checklist.
- **File structure** (App Router):
  - `app/` — routes: home, `login`, `signup`, `dashboard`, `dashboard/requests/[id]`, and auth route handlers (`auth/callback`, `auth/confirm`).
  - `app/actions/` — server actions for auth and request mutations.
  - `components/` — dashboard UI and reusable shadcn/ui primitives.
  - `lib/` — Supabase clients (browser/server/middleware), data access, triage rules, types, helpers.
  - `supabase/migrations/` — SQL for tables, columns (incl. SLA), and RLS.
- **Commit history** — small, focused commits describing each feature area (queue, auth, detail view, triage helper, migrations).

---

## 4. Verification — what I tested and how

**Automated:**
- `npm run lint` — passes clean (ESLint).
- `npm run build` — production build compiles, type-checks, and generates all routes successfully.

**Manual (against the deployed app):**
- Signed out → visiting `/dashboard` redirects to `/login` (middleware guard verified).
- Sign up → email confirmation received → confirmation link signs the user in and lands on `/dashboard`.
- Sign in / sign out cycle re-protects the dashboard.
- Created a request and confirmed it appears at the top of the queue.
- Edited priority and status inline; verified the change persists and a history event is logged.
- Applied each filter (status, priority, category) and the search box; verified the row set updates.
- Opened a request detail; added a note; verified it appears in the thread and creates a history entry.
- Confirmed the triage helper renders rules-based suggestions.
- Checked desktop and mobile layouts (responsive table, mobile navigation).

**Email delivery:**
- Configured Brevo custom SMTP in Supabase; verified the confirmation email is sent (Brevo logs) and delivered, and that the link completes via `/auth/confirm`.

---

## 5. AI workflow & engineering judgment

**Triage helper — design choice:** I implemented a deterministic **rules engine** (`lib/triage/rules.ts`, `suggestTriageActions`) rather than an external LLM call. Rationale:
- No API keys, no token cost, no PII leaving the system.
- Predictable, auditable output suitable for an ops/runbook context.
- Trivial to unit test and extend with org-specific playbooks.
The detail page states clearly that suggestions are rules-based with no external model. `AI_WORKFLOW.md` documents how to promote this to a real LLM safely (server-only secret, server-action/route-handler calls, PII redaction, traceability) if needed.

**How I used AI tooling during development:**
- Used an AI coding assistant to scaffold and iterate on the App Router structure, Supabase SSR auth wiring, and the dashboard UI.
- Applied my own judgment on architecture: server actions for all mutations, defense-in-depth auth (middleware + layout + action checks + RLS), and an audit trail via `request_events`.
- Diagnosed and fixed real integration issues myself — e.g. switching email confirmation from the PKCE `code` flow to the `token_hash` + `verifyOtp` flow to fix cross-device confirmation, and configuring custom SMTP for reliable email delivery.

---

## Known limitations / next steps
- Triage helper is rules-based by design; an LLM upgrade path is documented.
- SMTP sender currently uses a freemail "from" address; a verified custom domain would improve deliverability.
- Roles/permissions are coarse (any authenticated user); per-role RLS policies would be the next refinement.
