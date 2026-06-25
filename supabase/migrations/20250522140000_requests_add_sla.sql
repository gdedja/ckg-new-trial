-- Patch: add sla if you already ran 20250522130000_cgk_trial_extend.sql before sla was included.
-- Safe to run multiple times.

alter table public.requests
  add column if not exists sla text;
