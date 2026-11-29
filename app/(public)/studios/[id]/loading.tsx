import { Skeleton } from "@/components/ui/skeleton";

export default function StudioDetailsLoading() {
    return (
        <section className="py-8 sm:py-12" aria-busy="true" aria-label="Loading studio">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Skeleton className="mb-6 h-5 w-40" />
                <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                    <div className="space-y-8">
                        <Skeleton className="aspect-16/10 w-full rounded-2xl" />
                        <div className="space-y-3">
                            <Skeleton className="h-6 w-28 rounded-full" />
                            <Skeleton className="h-10 w-3/4" />
                            <Skeleton className="h-5 w-1/2" />
                        </div>
                        <div className="space-y-3">
                            <Skeleton className="h-6 w-40" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                        </div>
                    </div>
                    <Skeleton className="h-80 w-full rounded-2xl" />
                </div>
            </div>
        </section>
    );
}