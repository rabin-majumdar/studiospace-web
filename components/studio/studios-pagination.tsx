import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { studiosHref, type StudioQuery } from "@/lib/studio-filters";
import { cn } from "@/lib/utils";

const pageItems = (page: number, total: number): (number | "gap")[] => {
    const pages = [...new Set([1, total, page - 1, page, page + 1])]
        .filter((value) => value >= 1 && value <= total)
        .sort((a, b) => a - b);

    const items: (number | "gap")[] = [];
    pages.forEach((value, index) => {
        if (index > 0 && value - pages[index - 1] > 1) items.push("gap");
        items.push(value);
    });
    return items;
};

interface StudiosPaginationProps {
    query: StudioQuery;
    totalPages: number;
}

export function StudiosPagination({ query, totalPages }: StudiosPaginationProps) {
    if (totalPages <= 1) return null;

    const { page } = query;
    const disabledClass = "pointer-events-none opacity-50";

    return (
        <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
            <Link
                href={studiosHref(query, page - 1)}
                aria-disabled={page <= 1}
                tabIndex={page <= 1 ? -1 : undefined}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), page <= 1 && disabledClass)}
            >
                <ChevronLeft className="size-4" />
                Previous
            </Link>

            {pageItems(page, totalPages).map((item, index) =>
                item === "gap" ? (
                    <span key={`gap-${index}`} className="px-1 text-muted-foreground" aria-hidden="true">
                        …
                    </span>
                ) : (
                    <Link
                        key={item}
                        href={studiosHref(query, item)}
                        aria-current={item === page ? "page" : undefined}
                        className={buttonVariants({
                            variant: item === page ? "default" : "outline",
                            size: "sm",
                        })}
                    >
                        {item}
                    </Link>
                )
            )}

            <Link
                href={studiosHref(query, page + 1)}
                aria-disabled={page >= totalPages}
                tabIndex={page >= totalPages ? -1 : undefined}
                className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    page >= totalPages && disabledClass
                )}
            >
                Next
                <ChevronRight className="size-4" />
            </Link>
        </nav>
    );
}