import Link from "next/link";

import { SupabaseMissingCallout } from "@/components/supabase-missing-callout";
import { LoginForm } from "./login-form";
import { safeNextPath } from "@/lib/auth/redirect";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type LoginPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath = safeNextPath(params.next);
  const urlError = params.error;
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
          {urlError ? (
            <p
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-center text-sm text-destructive"
              role="alert"
            >
              {urlError}
            </p>
          ) : null}
          <LoginForm nextPath={nextPath} />
        </div>
      </main>
    </div>
  );
}
