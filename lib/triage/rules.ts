import type { RequestPriority, RequestStatus } from "@/lib/types/triage-request";

/**
 * Rules-based triage helper (no external AI — predictable, free, easy to review).
 * Swap for an LLM call later if you add `OPENAI_API_KEY` and document costs/PII.
 */
export function suggestTriageActions(input: {
  title: string;
  requester: string;
  category: string;
  owner: string;
  priority: RequestPriority;
  status: RequestStatus;
}): string[] {
  const tips: string[] = [];

  if (input.priority === "P0" || input.priority === "P1") {
    tips.push(
      "High priority: acknowledge quickly and confirm blast radius before deeper work."
    );
  }

  if (input.status === "new") {
    tips.push(
      "Still “new”: capture impact/urgency in a note, then move to triaged when classified."
    );
  }

  if (input.owner === "—") {
    tips.push("No owner: assign someone accountable for next steps.");
  }

  if (input.category === "—" || input.category === "General") {
    tips.push(
      "Category is broad — refine if it helps routing (e.g. infra, billing, access)."
    );
  }

  if (input.requester === "—") {
    tips.push("Requester missing — confirm who reported so you can follow up.");
  }

  if (tips.length === 0) {
    tips.push("Looks in good shape — scan notes/history, then resolve or escalate as needed.");
  }

  return tips;
}
