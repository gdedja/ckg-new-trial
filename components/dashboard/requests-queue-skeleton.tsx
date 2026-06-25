import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function RequestsQueueSkeleton() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      <div className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card
            key={i}
            className="border-border/80 bg-card/80 shadow-none ring-1 ring-border/60"
          >
            <CardHeader className="pb-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="mt-2 h-9 w-16" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-3 w-full max-w-[12rem]" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border/80 shadow-sm ring-1 ring-border/60">
        <CardHeader className="border-b border-border/60 pb-4">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="mt-2 h-3 w-full max-w-md" />
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
            <Skeleton className="h-9 w-full max-w-md rounded-lg" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-8 w-[9.5rem] rounded-lg" />
              <Skeleton className="h-8 w-[9.5rem] rounded-lg" />
              <Skeleton className="h-8 w-[9.5rem] rounded-lg" />
            </div>
          </div>
          <div className="space-y-2 rounded-xl border border-border/60 p-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-md" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
