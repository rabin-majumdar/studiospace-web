import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { StudioCard } from "@/components/studio/studio-card";
import { fetchStudios } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Studio } from "@/types";

function FeaturedMessage({
    title,
    text,
    href,
    cta,
}: {
    title: string;
    text: string;
    href: string;
    cta: string;
}) {
    return (
        <div className="rounded-xl border border-dashed border-border bg-card px-6 py-14 text-center">
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">{text}</p>
            <Link href={href} className={cn(buttonVariants(), "mt-6")}>
                {cta}
            </Link>
        </div>
    );
}

export async function FeaturedStudios() {
    let studios: Studio[] = [];
    let hasError = false;

    try {
        const response = await fetchStudios("?limit=6&sort=rating");
        studios = response.data;
    } catch {
        hasError = true;
    }

    return (
        <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <SectionHeading
                        align="left"
                        eyebrow="Featured"
                        title="Top-rated studios right now"
                        description="Hand-picked spaces with the best reviews from creators who have booked them."
                    />
                    <Link href="/studios" className={buttonVariants({ variant: "outline" })}>
                        View all studios
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

                {hasError ? (
                    <FeaturedMessage
                        title="Studios are taking a moment to load"
                        text="We could not reach the studio list just now. Refresh the page or browse all studios."
                        href="/studios"
                        cta="Browse all studios"
                    />
                ) : studios.length === 0 ? (
                    <FeaturedMessage
                        title="No studios listed yet"
                        text="Be the first to list a space and start earning from your studio."
                        href="/add-studio"
                        cta="List your studio"
                    />
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {studios.map((studio) => (
                            <StudioCard key={studio._id} studio={studio} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}