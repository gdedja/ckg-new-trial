import { RequestsQueue } from "@/components/dashboard/requests-queue";
import { fetchRequestsForDashboard } from "@/lib/data/requests";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const userEmail = user?.email ?? "";

  const { requests, error } = await fetchRequestsForDashboard();

  return (
    <RequestsQueue
      initialRequests={requests}
      fetchError={error}
      userEmail={userEmail}
    />
  );
}
