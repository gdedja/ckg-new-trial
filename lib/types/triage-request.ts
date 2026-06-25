import type { RequestRow } from "@/lib/supabase/database.types";

import { formatRelativeTime } from "@/lib/format-relative-time";

export type RequestPriority = "P0" | "P1" | "P2" | "P3";
export type RequestStatus = "new" | "triaged" | "escalated" | "resolved";

/** Row shape for the dashboard queue (mapped from DB). */
export type TriageRequest = {
  id: string;
  title: string;
  requester: string;
  category: string;
  owner: string;
  priority: RequestPriority;
  status: RequestStatus;
  /** ISO timestamp for detail view */
  createdAt: string;
  opened: string;
  sla: string;
};

const PRIORITIES = new Set<RequestPriority>(["P0", "P1", "P2", "P3"]);
const STATUSES = new Set<RequestStatus>([
  "new",
  "triaged",
  "escalated",
  "resolved",
]);

export function parsePriority(value: string): RequestPriority {
  if (PRIORITIES.has(value as RequestPriority)) {
    return value as RequestPriority;
  }
  return "P3";
}

export function parseStatus(value: string): RequestStatus {
  if (STATUSES.has(value as RequestStatus)) {
    return value as RequestStatus;
  }
  return "new";
}

export function statusLabel(status: RequestStatus): string {
  const map: Record<RequestStatus, string> = {
    new: "New",
    triaged: "Triaged",
    escalated: "Escalated",
    resolved: "Resolved",
  };
  return map[status];
}

function pickOwner(row: RequestRow): string {
  const o = row.owner?.trim();
  if (o) return o;
  return "—";
}

export function mapRequestRowToTriageRequest(
  row: RequestRow,
  nowMs?: number
): TriageRequest {
  const now = nowMs ?? Date.now();
  return {
    id: row.id,
    title: row.title,
    requester: row.requester?.trim() ? row.requester : "—",
    category: row.category?.trim() ? row.category : "—",
    owner: pickOwner(row),
    priority: parsePriority(row.priority),
    status: parseStatus(row.status),
    createdAt: row.created_at,
    opened: formatRelativeTime(row.created_at, now),
    sla: row.sla?.trim() ? row.sla : "—",
  };
}
