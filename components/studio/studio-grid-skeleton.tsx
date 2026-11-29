import { Skeleton } from "@/components/ui/skeleton";

export function StudioGridSkeleton({ count = 9 }: { count?: number }) {
    return (
        <div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
            aria-label="Loading studios"
        >
            {Array.from({ length: count }).map((_, index) => (
                <div key={index} className="overflow-hidden rounded-xl border border-border bg-card">
                    <Skeleton className="aspect-4/3 w-full rounded-none" />
                    <div className="space-y-3 p-5">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                </div>
            ))}
        </div>
    );
}