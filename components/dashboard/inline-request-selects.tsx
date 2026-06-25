"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import {
  updateRequestPriority,
  updateRequestStatus,
} from "@/app/actions/requests";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { RequestPriority, RequestStatus } from "@/lib/types/triage-request";

export function InlinePrioritySelect({
  requestId,
  value,
}: {
  requestId: string;
  value: RequestPriority;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <Select
      value={value}
      onValueChange={(v) => {
        if (!v) return;
        start(async () => {
          const res = await updateRequestPriority(requestId, v);
          if (!res.error) router.refresh();
        });
      }}
      disabled={pending}
    >
      <SelectTrigger className="h-8 min-w-[4.5rem] border-border/80 bg-muted/20 px-2 text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {(["P0", "P1", "P2", "P3"] as const).map((p) => (
          <SelectItem key={p} value={p}>
            {p}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function InlineStatusSelect({
  requestId,
  value,
}: {
  requestId: string;
  value: RequestStatus;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <Select
      value={value}
      onValueChange={(v) => {
        if (!v) return;
        start(async () => {
          const res = await updateRequestStatus(requestId, v);
          if (!res.error) router.refresh();
        });
      }}
      disabled={pending}
    >
      <SelectTrigger className="h-8 min-w-[6.5rem] border-border/80 bg-muted/20 px-2 text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {(
          [
            "new",
            "triaged",
            "escalated",
            "resolved",
          ] as const
        ).map((s) => (
          <SelectItem key={s} value={s}>
            {s}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
