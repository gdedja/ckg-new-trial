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

export default function ServicesPage() {
  const services = [
    {
      name: "Auth & Access",
      owner: "Identity Team",
      status: "Healthy",
      hint: "Use this for login, account, and permission requests.",
    },
    {
      name: "Order Pipeline",
      owner: "Fulfillment Ops",
      status: "Watch",
      hint: "Track queue backlogs, delayed processing, and escalations.",
    },
    {
      name: "Billing Portal",
      owner: "Finance Systems",
      status: "Healthy",
      hint: "Use for invoice mismatches and payment failure triage.",
    },
  ] as const;

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
        <CardHeader>
          <CardTitle>Services</CardTitle>
          <CardDescription>
            Lightweight service catalog to help route requests quickly.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.name}
              size="sm"
              className="border-border/70 bg-muted/20 ring-1 ring-border/50"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-sm">{service.name}</CardTitle>
                  <Badge variant={service.status === "Watch" ? "destructive" : "secondary"}>
                    {service.status}
                  </Badge>
                </div>
                <CardDescription className="text-xs">
                  Owner: {service.owner}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                {service.hint}
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
        <CardHeader>
          <CardTitle>Next action</CardTitle>
          <CardDescription>
            Jump back to the live queue to update owner, status, or priority.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button nativeButton={false} render={<Link href="/dashboard" />}>
            Open queue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
