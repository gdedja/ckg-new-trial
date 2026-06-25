import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>
            Current operator session and default workspace preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-muted/20 px-3 py-2">
            <span className="text-muted-foreground">Signed-in account</span>
            <span className="font-medium">{user?.email ?? "Unknown user"}</span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-muted/20 px-3 py-2">
            <span className="text-muted-foreground">Dashboard access</span>
            <Badge variant="secondary">Protected</Badge>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-muted/20 px-3 py-2">
            <span className="text-muted-foreground">Email confirmation flow</span>
            <Badge variant="outline">Enabled</Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Preferences in this screen are intentionally lightweight for trial scope.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
