import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioFilters } from "@/components/studio/studio-filters";
import { StudioGridSkeleton } from "@/components/studio/studio-grid-skeleton";
import { StudiosResults } from "@/components/studio/studios-results";
import { parseStudioQuery } from "@/lib/studio-filters";

export const metadata: Metadata = {
    title: "Explore Studios",
    description:
        "Search photo studios, film stages, podcast lounges, music suites and art workshops. Filter by category, price and location.",
};

export default async function StudiosPage({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
    const query = parseStudioQuery(await searchParams);
    const queryKey = JSON.stringify(query);

    return (
        <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <header className="mb-8 max-w-2xl">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Explore Studios</h1>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                        Find the right room for your next shoot, session or class. Filter by category and
                        price, then open a studio to see its gear, photos and reviews.
                    </p>
                </header>

                <StudioFilters key={`filters-${queryKey}`} query={query} />

                <Suspense key={`results-${queryKey}`} fallback={<StudioGridSkeleton />}>
                    <StudiosResults query={query} />
                </Suspense>
            </div>
        </section>
    );
}