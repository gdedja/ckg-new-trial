-- CGK AI Developer Trial: requester, category, owner, description + notes + activity history.
-- Run after 20250522120000_create_requests.sql (or on existing projects).

alter table public.requests
  add column if not exists requester text,
  add column if not exists category text,
  add column if not exists owner text,
  add column if not exists description text,
  add column if not exists sla text;

create table if not exists public.request_notes (
  id uuid primary key default gen_random_uuid (),
  request_id uuid not null references public.requests (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now (),
  created_by text
);

create table if not exists public.request_events (
  id uuid primary key default gen_random_uuid (),
  request_id uuid not null references public.requests (id) on delete cascade,
  message text not null,
  created_at timestamptz not null default now (),
  actor_email text
);

create index if not exists request_notes_request_id_idx on public.request_notes (request_id);
create index if not exists request_events_request_id_idx on public.request_events (request_id);

-- RLS: authenticated users can read/write (internal tool). Tighten per-tenant as needed.
alter table public.requests enable row level security;
alter table public.request_notes enable row level security;
alter table public.request_events enable row level security;

drop policy if exists "requests_select_auth" on public.requests;
drop policy if exists "requests_insert_auth" on public.requests;
drop policy if exists "requests_update_auth" on public.requests;

create policy "requests_select_auth" on public.requests for select to authenticated using (true);
create policy "requests_insert_auth" on public.requests for insert to authenticated with check (true);
create policy "requests_update_auth" on public.requests for update to authenticated using (true) with check (true);

drop policy if exists "notes_select_auth" on public.request_notes;
drop policy if exists "notes_insert_auth" on public.request_notes;

create policy "notes_select_auth" on public.request_notes for select to authenticated using (true);
create policy "notes_insert_auth" on public.request_notes for insert to authenticated with check (true);

drop policy if exists "events_select_auth" on public.request_events;
drop policy if exists "events_insert_auth" on public.request_events;

create policy "events_select_auth" on public.request_events for select to authenticated using (true);
create policy "events_insert_auth" on public.request_events for insert to authenticated with check (true);
