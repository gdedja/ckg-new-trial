"use client";

import { useActionState } from "react";

import { addRequestNoteForm, type ActionResult } from "@/app/actions/requests";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initial: ActionResult = { error: null };

export function RequestNoteForm({ requestId }: { requestId: string }) {
  const bound = addRequestNoteForm.bind(null, requestId);
  const [state, formAction, pending] = useActionState(bound, initial);

  return (
    <form action={formAction} className="space-y-2">
      <label className="text-sm font-medium text-muted-foreground" htmlFor="note-body">
        Add a note
      </label>
      <Textarea
        id="note-body"
        name="body"
        rows={4}
        placeholder="Impact, customer quote, reproduction, next steps…"
        className="resize-y border-border/80 bg-muted/20"
        disabled={pending}
        required
      />
      {state.error ? (
        <p className="text-sm text-destructive" role="alert">
          {state.error}
        </p>
      ) : null}
      <Button type="submit" size="sm" disabled={pending} className={cn(pending && "opacity-70")}>
        {pending ? "Saving…" : "Post note"}
      </Button>
    </form>
  );
}
