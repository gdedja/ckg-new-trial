"use client";

import Link from "next/link";
import * as React from "react";
import { SearchIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CreateRequestDialog } from "@/components/dashboard/create-request-dialog";
import {
  InlinePrioritySelect,
  InlineStatusSelect,
} from "@/components/dashboard/inline-request-selects";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  statusLabel,
  type RequestPriority,
  type RequestStatus,
  type TriageRequest,
} from "@/lib/types/triage-request";
import { cn } from "@/lib/utils";

function priorityBadge(priority: RequestPriority) {
  switch (priority) {
    case "P0":
      return (
        <Badge variant="destructive" className="font-mono tabular-nums">
          {priority}
        </Badge>
      );
    case "P1":
      return (
        <Badge
          variant="outline"
          className="border-amber-500/50 bg-amber-500/10 font-mono text-amber-100 tabular-nums"
        >
          {priority}
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary" className="font-mono tabular-nums">
          {priority}
        </Badge>
      );
  }
}

function statusStyle(status: RequestStatus) {
  switch (status) {
    case "new":
      return "text-sky-300";
    case "triaged":
      return "text-violet-300";
    case "escalated":
      return "text-amber-300";
    case "resolved":
      return "text-emerald-300";
    default:
      return "text-muted-foreground";
  }
}

export type RequestsQueueProps = {
  initialRequests: TriageRequest[];
  fetchError: string | null;
  userEmail: string;
};

export function RequestsQueue({
  initialRequests,
  fetchError,
  userEmail,
}: RequestsQueueProps) {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string | null>("all");
  const [priority, setPriority] = React.useState<string | null>("all");
  const [category, setCategory] = React.useState<string | null>("all");

  const categoryOptions = React.useMemo(() => {
    const names = new Set(
      initialRequests.map((r) => r.category).filter((c) => c && c !== "—")
    );
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [initialRequests]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialRequests.filter((row) => {
      if (status && status !== "all" && row.status !== status) return false;
      if (priority && priority !== "all" && row.priority !== priority)
        return false;
      if (category && category !== "all" && row.category !== category)
        return false;
      if (!q) return true;
      const hay =
        `${row.id} ${row.title} ${row.requester} ${row.category} ${row.owner}`.toLowerCase();
      return hay.includes(q);
    });
  }, [initialRequests, query, status, priority, category]);

  const openCount = initialRequests.filter((r) => r.status !== "resolved").length;
  const hotCount = initialRequests.filter(
    (r) => r.priority === "P0" || r.priority === "P1"
  ).length;
  const breachCount = initialRequests.filter((r) => r.sla === "Breaching").length;

  const hasRows = initialRequests.length > 0;
  const tableEmptyMessage = !hasRows
    ? "No requests yet. Create one with “New request”, or apply Supabase migrations under supabase/migrations."
    : "No requests match your filters.";

  const colSpan = 9;

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      {fetchError ? (
        <Card className="border-destructive/40 bg-destructive/10 ring-1 ring-destructive/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-destructive">
              Could not load requests
            </CardTitle>
            <CardDescription className="text-destructive/90">
              {fetchError}. Apply SQL in{" "}
              <code className="rounded bg-destructive/15 px-1 text-xs">
                supabase/migrations/
              </code>{" "}
              (e.g.{" "}
              <code className="rounded bg-destructive/15 px-1 text-xs">
                20250522130000_cgk_trial_extend.sql
              </code>
              , or{" "}
              <code className="rounded bg-destructive/15 px-1 text-xs">
                20250522140000_requests_add_sla.sql
              </code>{" "}
              if only <code className="text-xs">sla</code> is missing), then check RLS for the{" "}
              <code className="text-xs">authenticated</code> role.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-lg font-semibold tracking-tight">
            Queue
          </h2>
          <p className="text-sm text-muted-foreground">
            CGK trial scope: view, create, filter, and edit priority/status inline.
          </p>
        </div>
        <CreateRequestDialog userEmail={userEmail} />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="border-border/80 bg-card/80 shadow-none ring-1 ring-border/60">
          <CardHeader className="pb-2">
            <CardDescription>Open requests</CardDescription>
            <CardTitle className="font-heading text-3xl font-semibold tabular-nums">
              {openCount}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Excludes resolved.
          </CardContent>
        </Card>
        <Card className="border-border/80 bg-card/80 shadow-none ring-1 ring-border/60">
          <CardHeader className="pb-2">
            <CardDescription>P0 / P1</CardDescription>
            <CardTitle className="font-heading text-3xl font-semibold tabular-nums">
              {hotCount}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Highest urgency items in the backlog.
          </CardContent>
        </Card>
        <Card className="border-border/80 bg-card/80 shadow-none ring-1 ring-border/60">
          <CardHeader className="pb-2">
            <CardDescription>SLA at risk</CardDescription>
            <CardTitle className="font-heading text-3xl font-semibold text-amber-300 tabular-nums">
              {breachCount}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Rows with SLA marked “Breaching”.
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
        <CardHeader className="border-b border-border/60 pb-4">
          <div className="flex flex-col gap-1">
            <CardTitle className="font-heading text-lg">Live queue</CardTitle>
            <CardDescription>
              Newest first. Open a row for notes, history, and triage suggestions.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="relative max-w-md flex-1">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, requester, category, owner…"
                className="h-9 border-border/80 bg-muted/30 pl-9"
                aria-label="Search requests"
                disabled={!hasRows}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Select
                value={category}
                onValueChange={setCategory}
                disabled={!hasRows || Boolean(fetchError)}
              >
                <SelectTrigger className="min-w-[9.5rem] border-border/80 bg-muted/25">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {categoryOptions.map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={status}
                onValueChange={setStatus}
                disabled={!hasRows || Boolean(fetchError)}
              >
                <SelectTrigger className="min-w-[9.5rem] border-border/80 bg-muted/25">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="triaged">Triaged</SelectItem>
                  <SelectItem value="escalated">Escalated</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={priority}
                onValueChange={setPriority}
                disabled={!hasRows || Boolean(fetchError)}
              >
                <SelectTrigger className="min-w-[9.5rem] border-border/80 bg-muted/25">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All priorities</SelectItem>
                  <SelectItem value="P0">P0</SelectItem>
                  <SelectItem value="P1">P1</SelectItem>
                  <SelectItem value="P2">P2</SelectItem>
                  <SelectItem value="P3">P3</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-muted/10">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="w-[7rem] pl-4 font-medium text-muted-foreground">
                    ID
                  </TableHead>
                  <TableHead className="min-w-[10rem] font-medium text-muted-foreground">
                    Title
                  </TableHead>
                  <TableHead className="font-medium text-muted-foreground">
                    Requester
                  </TableHead>
                  <TableHead className="font-medium text-muted-foreground">
                    Category
                  </TableHead>
                  <TableHead className="font-medium text-muted-foreground">
                    Priority
                  </TableHead>
                  <TableHead className="font-medium text-muted-foreground">
                    Status
                  </TableHead>
                  <TableHead className="font-medium text-muted-foreground">
                    Owner
                  </TableHead>
                  <TableHead className="font-medium text-muted-foreground">
                    Created
                  </TableHead>
                  <TableHead className="pr-4 font-medium text-muted-foreground">
                    SLA
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fetchError ? (
                  <TableRow className="border-border/40 hover:bg-transparent">
                    <TableCell
                      colSpan={colSpan}
                      className="py-12 text-center text-muted-foreground"
                    >
                      Fix the error above to load rows.
                    </TableCell>
                  </TableRow>
                ) : filtered.length === 0 ? (
                  <TableRow className="border-border/40 hover:bg-transparent">
                    <TableCell
                      colSpan={colSpan}
                      className="max-w-prose py-14 text-center text-muted-foreground"
                    >
                      {tableEmptyMessage}
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((row) => (
                    <TableRow
                      key={row.id}
                      className="border-border/50 transition-colors hover:bg-muted/40"
                    >
                      <TableCell className="max-w-[7rem] truncate pl-4 font-mono text-xs text-muted-foreground">
                        {row.id.slice(0, 8)}…
                      </TableCell>
                      <TableCell className="max-w-[14rem] font-medium">
                        <Link
                          href={`/dashboard/requests/${row.id}`}
                          className="text-foreground underline-offset-4 hover:underline"
                        >
                          {row.title}
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.requester}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.category}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {priorityBadge(row.priority)}
                          <InlinePrioritySelect
                            requestId={row.id}
                            value={row.priority}
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                          <span
                            className={cn(
                              "text-xs font-medium sm:hidden",
                              statusStyle(row.status)
                            )}
                          >
                            {statusLabel(row.status)}
                          </span>
                          <InlineStatusSelect
                            requestId={row.id}
                            value={row.status}
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.owner}
                      </TableCell>
                      <TableCell className="text-muted-foreground tabular-nums text-xs">
                        {row.opened}
                      </TableCell>
                      <TableCell
                        className={cn(
                          "pr-4 text-xs tabular-nums",
                          row.sla === "Breaching"
                            ? "font-medium text-amber-300"
                            : "text-muted-foreground"
                        )}
                      >
                        {row.sla}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
