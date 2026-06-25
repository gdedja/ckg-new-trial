import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SupabaseMissingCallout() {
  return (
    <Card className="max-w-lg border-amber-500/40 bg-amber-500/5 ring-1 ring-amber-500/20">
      <CardHeader>
        <CardTitle className="text-lg text-amber-950 dark:text-amber-100">
          Configure Supabase
        </CardTitle>
        <CardDescription className="text-amber-900/80 dark:text-amber-100/80">
          The app needs your project URL and anon key before authentication can
          run. Without them, middleware used to crash and every route returned
          an error.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-amber-950/90 dark:text-amber-50/90">
        <ol className="list-inside list-decimal space-y-2">
          <li>
            Copy{" "}
            <code className="rounded bg-amber-500/15 px-1 py-0.5 text-xs">
              .env.example
            </code>{" "}
            to{" "}
            <code className="rounded bg-amber-500/15 px-1 py-0.5 text-xs">
              .env.local
            </code>{" "}
            in the{" "}
            <strong className="font-medium">project root</strong> (next to{" "}
            <code className="text-xs">package.json</code>), not inside the{" "}
            <code className="text-xs">app</code> folder — Next.js only reads
            env files from the root.
          </li>
          <li>
            In the{" "}
            <a
              className="font-medium underline underline-offset-2"
              href="https://supabase.com/dashboard/project/_/settings/api"
              target="_blank"
              rel="noreferrer"
            >
              Supabase dashboard → Project Settings → API
            </a>
            , copy the project URL and the{" "}
            <code className="text-xs">anon</code> public key.
          </li>
          <li>
            Set{" "}
            <code className="rounded bg-amber-500/15 px-1 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="rounded bg-amber-500/15 px-1 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>
            , then restart{" "}
            <code className="rounded bg-amber-500/15 px-1 py-0.5 text-xs">
              npm run dev
            </code>
            .
          </li>
        </ol>
        <p>
          <Link
            href="/"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Refresh home
          </Link>{" "}
          after saving <code className="text-xs">.env.local</code>.
        </p>
      </CardContent>
    </Card>
  );
}
