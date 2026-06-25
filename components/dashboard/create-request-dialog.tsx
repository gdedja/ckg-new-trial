"use client";

import React, { useActionState, useState } from "react";

import { createRequest, type ActionResult } from "@/app/actions/requests";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initial: ActionResult = { error: null };

const selectClass =
  "h-8 w-full rounded-lg border border-input bg-muted/25 px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function CreateRequestDialog({ userEmail }: { userEmail: string }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(createRequest, initial);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm">New request</Button>} />
      <DialogContent
        showCloseButton
        className="max-h-[90vh] overflow-y-auto sm:max-w-lg"
      >
        <DialogHeader>
          <DialogTitle>New request</DialogTitle>
          <DialogDescription>
            Visible to other signed-in operators. After save you’ll land on the
            request detail page.
          </DialogDescription>
        </DialogHeader>
        <form action={formAction} className="grid gap-3">
          {state.error ? (
            <p
              className="rounded-md border border-destructive/40 bg-destructive/10 px-2 py-1.5 text-sm text-destructive"
              role="alert"
            >
              {state.error}
            </p>
          ) : null}
          <div className="grid gap-1.5">
            <label className="text-xs font-medium" htmlFor="title">
              Title
            </label>
            <Input id="title" name="title" required placeholder="Short summary" />
          </div>
          <div className="grid gap-1.5">
            <label className="text-xs font-medium" htmlFor="requester">
              Requester
            </label>
            <Input
              id="requester"
              name="requester"
              defaultValue={userEmail}
              placeholder="email or name"
            />
          </div>
          <div className="grid gap-1.5">
            <label className="text-xs font-medium" htmlFor="category">
              Category
            </label>
            <Input
              id="category"
              name="category"
              placeholder="e.g. access, billing, infra"
            />
          </div>
          <div className="grid gap-1.5">
            <label className="text-xs font-medium" htmlFor="owner">
              Owner (optional)
            </label>
            <Input id="owner" name="owner" placeholder="Who owns resolution?" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="grid gap-1.5">
              <label className="text-xs font-medium" htmlFor="priority">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                defaultValue="P2"
                className={cn(selectClass)}
              >
                <option value="P0">P0</option>
                <option value="P1">P1</option>
                <option value="P2">P2</option>
                <option value="P3">P3</option>
              </select>
            </div>
            <div className="grid gap-1.5">
              <label className="text-xs font-medium" htmlFor="status">
                Status
              </label>
              <select
                id="status"
                name="status"
                defaultValue="new"
                className={cn(selectClass)}
              >
                <option value="new">New</option>
                <option value="triaged">Triaged</option>
                <option value="escalated">Escalated</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>
          <div className="grid gap-1.5">
            <label className="text-xs font-medium" htmlFor="description">
              Details (optional)
            </label>
            <Textarea
              id="description"
              name="description"
              rows={3}
              placeholder="Context, links, customer impact…"
              className="min-h-[4.5rem] resize-y"
            />
          </div>
          <DialogFooter className="border-t-0 pt-2 sm:justify-end">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? "Creating…" : "Create request"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
