import Link from "next/link";
import { notFound } from "next/navigation";

import {
  InlinePrioritySelect,
  InlineStatusSelect,
} from "@/components/dashboard/inline-request-selects";
import { RequestNoteForm } from "@/components/dashboard/request-note-form";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { fetchRequestById } from "@/lib/data/requests";
import { suggestTriageActions } from "@/lib/triage/rules";
import {
  mapRequestRowToTriageRequest,
  statusLabel,
} from "@/lib/types/triage-request";

export const dynamic = "force-dynamic";

function formatWhen(iso: string) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export default async function RequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { request, notes, events, error } = await fetchRequestById(id);

  if (!request && !error) {
    notFound();
  }

  if (!request) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6 lg:p-8">
        <Card className="border-destructive/40 bg-destructive/10">
          <CardHeader>
            <CardTitle className="text-destructive">Could not load request</CardTitle>
            <CardDescription className="text-destructive/90">
              {error ?? "Unknown error."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard" className="text-sm underline underline-offset-4">
              Back to queue
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const triage = mapRequestRowToTriageRequest(request);
  const tips = suggestTriageActions({
    title: triage.title,
    requester: triage.requester,
    category: triage.category,
    owner: triage.owner,
    priority: triage.priority,
    status: triage.status,
  });

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Link href="/dashboard" className="hover:text-foreground hover:underline">
              Queue
            </Link>
            <span aria-hidden>/</span>
            <span className="font-mono">{request.id.slice(0, 8)}…</span>
          </div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            {request.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            Opened {formatWhen(request.created_at)} · Requester{" "}
            <span className="text-foreground">{triage.requester}</span> · Category{" "}
            <span className="text-foreground">{triage.category}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="font-mono">
            {triage.priority}
          </Badge>
          <InlinePrioritySelect requestId={request.id} value={triage.priority} />
          <Badge variant="secondary">{statusLabel(triage.status)}</Badge>
          <InlineStatusSelect requestId={request.id} value={triage.status} />
        </div>
      </div>

      {error ? (
        <Card className="border-amber-500/40 bg-amber-500/10">
          <CardHeader className="py-3">
            <CardTitle className="text-sm text-amber-200">
              Notes or history failed to load
            </CardTitle>
            <CardDescription className="text-amber-100/90">{error}</CardDescription>
          </CardHeader>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
            <CardHeader>
              <CardTitle className="text-lg">Description</CardTitle>
              <CardDescription>Original intake text from the reporter.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {request.description?.trim()
                  ? request.description
                  : "No description was provided."}
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
            <CardHeader>
              <CardTitle className="text-lg">Notes</CardTitle>
              <CardDescription>Operator-visible thread on this request.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RequestNoteForm requestId={request.id} />
              <Separator />
              {notes.length === 0 ? (
                <p className="text-sm text-muted-foreground">No notes yet.</p>
              ) : (
                <ul className="space-y-4">
                  {notes.map((n) => (
                    <li key={n.id} className="rounded-lg border border-border/60 bg-muted/15 p-3">
                      <p className="whitespace-pre-wrap text-sm">{n.body}</p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {n.created_by ?? "operator"} · {formatWhen(n.created_at)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
            <CardHeader>
              <CardTitle className="text-lg">Triage helper</CardTitle>
              <CardDescription>
                Rules-based suggestions (no external model). Safe to paste into runbooks.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                {tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
            <CardHeader>
              <CardTitle className="text-lg">History</CardTitle>
              <CardDescription>Automatic audit trail for field changes and notes.</CardDescription>
            </CardHeader>
            <CardContent>
              {events.length === 0 ? (
                <p className="text-sm text-muted-foreground">No events yet.</p>
              ) : (
                <ul className="space-y-3">
                  {events.map((e) => (
                    <li key={e.id} className="text-sm">
                      <p className="text-foreground">{e.message}</p>
                      <p className="text-xs text-muted-foreground">
                        {e.actor_email ?? "system"} · {formatWhen(e.created_at)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card className="border-border/80 bg-muted/10 shadow-none ring-1 ring-border/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Meta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm text-muted-foreground">
              <p>
                Owner: <span className="text-foreground">{triage.owner}</span>
              </p>
              <p>
                SLA: <span className="text-foreground">{triage.sla}</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
