import Link from "next/link";
import type { User } from "@supabase/supabase-js";

import { SupabaseMissingCallout } from "@/components/supabase-missing-callout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

type HomeProps = {
  searchParams: Promise<{ setup?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const configured = isSupabaseConfigured();
  const showSetup = params.setup === "supabase" || !configured;

  let user: User | null = null;

  if (configured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    user = data.user;
  }

  return (
    <div className="flex min-h-svh flex-col bg-muted/30">
      <header className="border-b bg-background/90 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="font-heading text-lg font-semibold">Ops Triage</span>
          <div className="flex items-center gap-2">
            {!configured ? null : user ? (
              <Button
                nativeButton={false}
                render={<Link href="/dashboard" />}
                size="sm"
              >
                Dashboard
              </Button>
            ) : (
              <>
                <Button
                  nativeButton={false}
                  render={<Link href="/login" />}
                  variant="ghost"
                  size="sm"
                >
                  Sign in
                </Button>
                <Button
                  nativeButton={false}
                  render={<Link href="/signup" />}
                  size="sm"
                >
                  Sign up
                </Button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-8 p-6">
        {showSetup ? <SupabaseMissingCallout /> : null}

        <Card className="w-full max-w-lg border-0 shadow-md ring-1 ring-foreground/10">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Internal operations triage
            </CardTitle>
            <CardDescription className="text-base">
              {!configured
                ? "Add Supabase keys in .env.local to enable sign-in and the dashboard."
                : user
                  ? `Signed in as ${user.email}. Open the dashboard to continue.`
                  : "Sign in to access the protected dashboard and Supabase-backed tools."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-3">
            {!configured ? null : user ? (
              <Button nativeButton={false} render={<Link href="/dashboard" />}>
                Go to dashboard
              </Button>
            ) : (
              <>
                <Button nativeButton={false} render={<Link href="/login" />}>
                  Sign in
                </Button>
                <Button
                  nativeButton={false}
                  render={<Link href="/signup" />}
                  variant="outline"
                >
                  Create account
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
