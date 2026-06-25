import { createClient } from "@/lib/supabase/server";
import {
  mapRequestRowToTriageRequest,
  type TriageRequest,
} from "@/lib/types/triage-request";
import type { RequestEventRow, RequestNoteRow, RequestRow } from "@/lib/supabase/database.types";

const REQUEST_COLUMNS =
  "id, title, requester, category, owner, priority, status, sla, description, created_at" as const;

export async function fetchRequestsForDashboard(): Promise<{
  requests: TriageRequest[];
  error: string | null;
}> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("requests")
    .select(REQUEST_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    return { requests: [], error: error.message };
  }

  const now = Date.now();
  const requests = (data ?? []).map((row) =>
    mapRequestRowToTriageRequest(row as RequestRow, now)
  );

  return { requests, error: null };
}

export async function fetchRequestById(id: string): Promise<{
  request: RequestRow | null;
  notes: RequestNoteRow[];
  events: RequestEventRow[];
  error: string | null;
}> {
  const supabase = await createClient();

  const { data: request, error: reqErr } = await supabase
    .from("requests")
    .select(REQUEST_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (reqErr) {
    return { request: null, notes: [], events: [], error: reqErr.message };
  }
  if (!request) {
    return { request: null, notes: [], events: [], error: null };
  }

  const [{ data: notes, error: nErr }, { data: events, error: eErr }] =
    await Promise.all([
      supabase
        .from("request_notes")
        .select("id, request_id, body, created_at, created_by")
        .eq("request_id", id)
        .order("created_at", { ascending: false }),
      supabase
        .from("request_events")
        .select("id, request_id, message, created_at, actor_email")
        .eq("request_id", id)
        .order("created_at", { ascending: false }),
    ]);

  const err = nErr?.message ?? eErr?.message ?? null;
  if (err) {
    return {
      request: request as RequestRow,
      notes: [],
      events: [],
      error: err,
    };
  }

  return {
    request: request as RequestRow,
    notes: (notes ?? []) as RequestNoteRow[],
    events: (events ?? []) as RequestEventRow[],
    error: null,
  };
}
