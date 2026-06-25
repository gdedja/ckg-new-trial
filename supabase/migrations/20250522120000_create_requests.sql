-- Requests queue for Ops Triage (run in Supabase SQL editor or via Supabase CLI).
-- Adjust RLS policies for your org; this only creates the table shape the app expects.

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid (),
  title text not null,
  priority text not null default 'P3',
  status text not null default 'new',
  owner text,
  sla text,
  created_at timestamptz not null default now()
);

create index if not exists requests_created_at_idx on public.requests (created_at desc);

comment on table public.requests is 'Operations triage queue items';
