/**
 * Smoke test: Supabase Auth signUp + signInWithPassword (same API as app/actions/auth.ts).
 *
 * Run: npm run test:auth
 * Requires: .env.local with NEXT_PUBLIC_SUPABASE_*, TEST_AUTH_EMAIL, TEST_AUTH_PASSWORD
 * Node 20.6+ (--env-file)
 */

import { createClient } from "@supabase/supabase-js";

function uniqueTestEmail(base) {
  const trimmed = base.trim();
  const at = trimmed.indexOf("@");
  if (at <= 0 || at === trimmed.length - 1) {
    throw new Error("TEST_AUTH_EMAIL must look like user@domain.com");
  }
  const local = trimmed.slice(0, at);
  const domain = trimmed.slice(at + 1);
  return `${local}+ops-triage-${Date.now()}@${domain}`;
}

function fail(message) {
  console.error(`\n❌ ${message}\n`);
  process.exit(1);
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const baseEmail = process.env.TEST_AUTH_EMAIL?.trim();
  const password = process.env.TEST_AUTH_PASSWORD ?? "";

  if (!url || !anonKey) {
    fail(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY (use .env.local; run via npm run test:auth)"
    );
  }

  if (
    url.includes("your-project.supabase.co") ||
    url.includes("placeholder")
  ) {
    fail(
      'NEXT_PUBLIC_SUPABASE_URL is still the template. In Supabase: Project Settings → API → "Project URL". It should look like https://abcdefgh.supabase.co (not your-project.supabase.co).'
    );
  }
  if (anonKey === "your-anon-key" || anonKey.length < 30) {
    fail(
      'NEXT_PUBLIC_SUPABASE_ANON_KEY looks like a placeholder. In Supabase: Project Settings → API → "anon" / "public" key (long JWT). Paste it into .env.local and run again.'
    );
  }

  if (!baseEmail) {
    fail("Missing TEST_AUTH_EMAIL (base inbox, e.g. you@gmail.com — script adds +ops-triage-<timestamp>)");
  }
  if (password.length < 8) {
    fail("TEST_AUTH_PASSWORD must be at least 8 characters (same rule as the signup form)");
  }

  const email = uniqueTestEmail(baseEmail);
  const supabase = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  console.log("\n--- 1) signUp ---");
  console.log("Email:", email);

  const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (signUpError) {
    console.error("signUp error:", signUpError.message);
    if (
      String(signUpError.message).includes("fetch") ||
      String(signUpError.cause?.message ?? "").includes("getaddrinfo")
    ) {
      console.error(
        "\nHint: DNS/network error — double-check NEXT_PUBLIC_SUPABASE_URL in .env.local (must be your real https://….supabase.co URL from Supabase Dashboard → Settings → API)."
      );
    }
    fail("signUp failed");
  }

  const userId = signUpData.user?.id ?? "(no user id)";
  console.log("signUp ok — user id:", userId);
  if (!signUpData.session) {
    console.log(
      "Note: no session yet (often means email confirmation is required in Supabase)."
    );
  }

  console.log("\n--- 2) signInWithPassword ---");

  const { data: signInData, error: signInError } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    });

  if (signInError) {
    console.error("signIn error:", signInError.message);
    console.log(
      "\nIf you see 'Email not confirmed', open the inbox for the address above and confirm, or disable email confirmation in Supabase for dev."
    );
    fail("signIn failed");
  }

  const session = signInData.session;
  if (!session) {
    fail("signIn returned no session");
  }

  console.log("signIn ok — access token length:", session.access_token.length);
  console.log("User id:", session.user.id);
  console.log("\n✅ signUp + signIn smoke test passed.\n");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
