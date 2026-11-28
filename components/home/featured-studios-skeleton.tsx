import { Skeleton } from "@/components/ui/skeleton";

export function FeaturedStudiosSkeleton() {
    return (
        <section className="py-16 sm:py-20" aria-busy="true" aria-label="Loading featured studios">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 space-y-3">
                    <Skeleton className="h-6 w-24 rounded-full" />
                    <Skeleton className="h-9 w-80 max-w-full" />
                    <Skeleton className="h-5 w-96 max-w-full" />
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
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
            </div>
        </section>
    );
}