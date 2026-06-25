/**
 * Public Supabase env (safe to expose to the browser via NEXT_PUBLIC_*).
 * When unset, middleware skips Supabase and pages show setup instructions.
 */
export function readSupabasePublicEnv(): {
  url: string;
  anonKey: string;
} | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) {
    return null;
  }
  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return readSupabasePublicEnv() !== null;
}
