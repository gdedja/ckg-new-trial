# AI / triage workflow

## Product choice

The trial spec allows either a lightweight **AI** assistant or a **rules-based** helper. This repo implements **`suggestTriageActions`** in `lib/triage/rules.ts` as a **deterministic rules engine**:

- No external API calls, no API keys, no token cost.
- Predictable output for demos and audits.
- Easy to unit test and extend with org-specific playbooks.

The request detail page surfaces these suggestions under **“Triage helper”** with copy that states there is no external model.

## Data flow (high level)

1. Operators sign in via Supabase Auth; middleware keeps the session fresh.
2. Queue data is read with the **anon** client under **RLS** as `authenticated`.
3. Creates and updates run in **server actions** (`app/actions/requests.ts`), which require a session and **append `request_events`** rows for an audit trail.
4. Notes are inserted into **`request_notes`**; each add also logs an event.

## Swapping in an LLM later

If you promote this to real AI triage:

1. Add a server-only secret (e.g. `OPENAI_API_KEY`) — **never** `NEXT_PUBLIC_*`.
2. Call the provider from a **server action** or **Route Handler**, not from client components.
3. Pass only fields you are allowed to send externally; redact PII per policy.
4. Log model id + prompt version in `request_events` for traceability (optional).
5. Update the detail page copy to reflect vendor and retention.

## Safety checklist

- [ ] RLS enabled on all tables holding customer or internal ops data.
- [ ] No service role key in browser or public env.
- [ ] Mutations go through server actions or API routes with `getUser()` checks.
- [ ] If using LLM: rate limits, timeouts, and fallbacks when the provider errors.
