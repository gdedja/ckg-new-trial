import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function RunbooksPage() {
  const runbooks = [
    {
      title: "P0 Incident Triage",
      category: "Incident",
      steps: [
        "Acknowledge within 5 minutes.",
        "Set owner and raise priority to P0/P1.",
        "Post status note every 15 minutes.",
      ],
    },
    {
      title: "Access Request Handling",
      category: "Access",
      steps: [
        "Validate requester identity.",
        "Check policy and required approvals.",
        "Resolve request and log completion note.",
      ],
    },
  ] as const;

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
        <CardHeader>
          <CardTitle>Runbooks</CardTitle>
          <CardDescription>
            Quick SOP references for consistent triage decisions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {runbooks.map((runbook) => (
            <Card
              key={runbook.title}
              size="sm"
              className="border-border/70 bg-muted/20 ring-1 ring-border/50"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-sm">{runbook.title}</CardTitle>
                  <Badge variant="outline">{runbook.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
                  {runbook.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
        <CardHeader>
          <CardTitle>Apply in queue</CardTitle>
          <CardDescription>
            Use these runbooks while updating requests in the main dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button nativeButton={false} render={<Link href="/dashboard" />}>
            Back to queue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
