"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

const PRIORITIES = new Set(["P0", "P1", "P2", "P3"]);
const STATUSES = new Set(["new", "triaged", "escalated", "resolved"]);

async function requireSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }
  return { supabase, user };
}

async function logEvent(
  supabase: Awaited<ReturnType<typeof createClient>>,
  requestId: string,
  message: string,
  actorEmail: string | undefined
) {
  await supabase.from("request_events").insert({
    request_id: requestId,
    message,
    actor_email: actorEmail ?? null,
  });
}

export type ActionResult = { error: string | null };

export async function createRequest(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const { supabase, user } = await requireSession();

  const title = String(formData.get("title") ?? "").trim();
  if (!title) {
    return { error: "Title is required." };
  }

  const requester =
    String(formData.get("requester") ?? "").trim() ||
    user.email ||
    "unknown";
  const category = String(formData.get("category") ?? "").trim() || "General";
  const ownerRaw = String(formData.get("owner") ?? "").trim();
  const priority = String(formData.get("priority") ?? "P3");
  const status = String(formData.get("status") ?? "new");
  const description = String(formData.get("description") ?? "").trim() || null;

  if (!PRIORITIES.has(priority)) {
    return { error: "Invalid priority." };
  }
  if (!STATUSES.has(status)) {
    return { error: "Invalid status." };
  }

  const { data, error } = await supabase
    .from("requests")
    .insert({
      title,
      requester,
      category,
      owner: ownerRaw || null,
      priority,
      status,
      description,
    })
    .select("id")
    .single();

  if (error) {
    return { error: error.message };
  }

  const id = data?.id;
  if (id) {
    await logEvent(
      supabase,
      id,
      `Request created: ${title}`,
      user.email ?? undefined
    );
    revalidatePath("/dashboard");
    revalidatePath(`/dashboard/requests/${id}`);
    redirect(`/dashboard/requests/${id}`);
  }

  return { error: "Request was not created." };
}

export async function updateRequestPriority(
  requestId: string,
  priority: string
): Promise<ActionResult> {
  if (!PRIORITIES.has(priority)) {
    return { error: "Invalid priority." };
  }

  const { supabase, user } = await requireSession();

  const { error } = await supabase
    .from("requests")
    .update({ priority })
    .eq("id", requestId);

  if (error) {
    return { error: error.message };
  }

  await logEvent(
    supabase,
    requestId,
    `Priority updated to ${priority}`,
    user.email ?? undefined
  );

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/requests/${requestId}`);
  return { error: null };
}

export async function updateRequestStatus(
  requestId: string,
  status: string
): Promise<ActionResult> {
  if (!STATUSES.has(status)) {
    return { error: "Invalid status." };
  }

  const { supabase, user } = await requireSession();

  const { error } = await supabase
    .from("requests")
    .update({ status })
    .eq("id", requestId);

  if (error) {
    return { error: error.message };
  }

  await logEvent(
    supabase,
    requestId,
    `Status updated to ${status}`,
    user.email ?? undefined
  );

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/requests/${requestId}`);
  return { error: null };
}

export async function addRequestNote(
  requestId: string,
  body: string
): Promise<ActionResult> {
  const trimmed = body.trim();
  if (!trimmed) {
    return { error: "Note cannot be empty." };
  }

  const { supabase, user } = await requireSession();

  const { error } = await supabase.from("request_notes").insert({
    request_id: requestId,
    body: trimmed,
    created_by: user.email ?? null,
  });

  if (error) {
    return { error: error.message };
  }

  await logEvent(
    supabase,
    requestId,
    `Note added (${trimmed.length} chars)`,
    user.email ?? undefined
  );

  revalidatePath(`/dashboard/requests/${requestId}`);
  revalidatePath("/dashboard");
  return { error: null };
}

export async function addRequestNoteForm(
  requestId: string,
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  return addRequestNote(requestId, String(formData.get("body") ?? ""));
}
