import Link from "next/link";

import { SupabaseMissingCallout } from "@/components/supabase-missing-callout";
import { SignupForm } from "./signup-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function SignupPage() {
  const configured = isSupabaseConfigured();

  return (
    <div className="flex min-h-svh flex-col bg-muted/40">
      <header className="border-b bg-background/80 px-6 py-4 backdrop-blur">
        <Link
          href="/"
          className="text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          ← Back to home
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center p-6">
        <div className="flex w-full max-w-md flex-col gap-6">
          {!configured ? <SupabaseMissingCallout /> : null}
          <SignupForm />
        </div>
      </main>
    </div>
  );
}
