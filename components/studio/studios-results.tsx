import Link from "next/link";
import { CloudOff, SearchX, type LucideIcon } from "lucide-react";
import { StudioCard } from "@/components/studio/studio-card";
import { StudiosPagination } from "@/components/studio/studios-pagination";
import { buttonVariants } from "@/components/ui/button";
import { fetchStudios } from "@/lib/api";
import { buildApiQuery, hasActiveFilters, studiosHref, type StudioQuery } from "@/lib/studio-filters";
import { cn } from "@/lib/utils";
import type { StudiosResponse } from "@/types";

interface StateAction {
    label: string;
    href: string;
    primary?: boolean;
}

function ResultsState({
    icon: Icon,
    title,
    text,
    actions,
}: {
    icon: LucideIcon;
    title: string;
    text: string;
    actions: StateAction[];
}) {
    return (
        <div className="rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon className="size-7" />
            </span>
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">{text}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
                {actions.map((action) => (
                    <Link
                        key={action.label}
                        href={action.href}
                        className={buttonVariants({ variant: action.primary ? "default" : "outline" })}
                    >
                        {action.label}
                    </Link>
                ))}
            </div>
        </div>
    );
}

export async function StudiosResults({ query }: { query: StudioQuery }) {
    let result: StudiosResponse | null = null;
    try {
        result = await fetchStudios(buildApiQuery(query));
    } catch {
        result = null;
    }

    if (!result) {
        return (
            <ResultsState
                icon={CloudOff}
                title="Studios are taking a moment to load"
                text="We could not reach the studio list just now. Please try again in a few seconds."
                actions={[{ label: "Try again", href: studiosHref(query), primary: true }]}
            />
        );
    }

    const { data, meta } = result;

    if (data.length === 0) {
        const filtered = hasActiveFilters(query);
        return (
            <ResultsState
                icon={SearchX}
                title={filtered ? "No studios match your search" : "No studios listed yet"}
                text={
                    filtered
                        ? "Try a different keyword, widen the price range or clear the filters to see every studio."
                        : "Be the first to list a space and start earning from your studio."
                }
                actions={
                    filtered
                        ? [
                            { label: "Clear filters", href: "/studios", primary: true },
                            { label: "List your studio", href: "/add-studio" },
                        ]
                        : [{ label: "List your studio", href: "/add-studio", primary: true }]
                }
            />
        );
    }

    const from = (meta.page - 1) * meta.limit + 1;
    const to = from + data.length - 1;

    return (
        <>
            <p className={cn("mb-6 text-sm text-muted-foreground")}>
                Showing {from}-{to} of {meta.total} {meta.total === 1 ? "studio" : "studios"}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.map((studio) => (
                    <StudioCard key={studio._id} studio={studio} />
                ))}
            </div>
            <StudiosPagination query={query} totalPages={meta.totalPages} />
        </>
    );
}