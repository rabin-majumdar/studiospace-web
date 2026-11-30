import { cn } from "@/lib/utils";
import type { BookingStatus } from "@/types";

const STYLES: Record<BookingStatus, string> = {
    Pending: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200",
    Confirmed: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200",
    Completed: "bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-200",
    Cancelled: "bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-200",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                STYLES[status]
            )}
        >
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            {status}
        </span>
    );
}