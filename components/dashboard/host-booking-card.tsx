import Link from "next/link";
import { Check, Loader2, Mail, User, X } from "lucide-react";
import { StatusBadge } from "@/components/booking/status-badge";
import { Button } from "@/components/ui/button";
import { formatBookingDate, formatMoney, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Booking } from "@/types";

export type HostAction = "Confirmed" | "Completed" | "Cancelled";

interface HostBookingCardProps {
    booking: Booking;
    busy: boolean;
    onAction: (booking: Booking, status: HostAction) => void;
}

export function HostBookingCard({ booking, busy, onAction }: HostBookingCardProps) {
    const spinner = busy ? <Loader2 className="size-4 animate-spin" /> : null;

    return (
        <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                    <h3 className="text-lg font-semibold">
                        <Link href={`/studios/${booking.studioId}`} className="hover:underline">
                            {booking.studioTitle}
                        </Link>
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                            <User className="size-4" />
                            {booking.bookerName}
                        </span>
                        <a
                            href={`mailto:${booking.bookerEmail}`}
                            className="flex items-center gap-1.5 break-all hover:text-foreground hover:underline"
                        >
                            <Mail className="size-4 shrink-0" />
                            {booking.bookerEmail}
                        </a>
                    </p>
                </div>
                <StatusBadge status={booking.status} />
            </div>

            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-4">
                <div>
                    <dt className="text-muted-foreground">Date</dt>
                    <dd className="mt-0.5 font-medium">{formatBookingDate(booking.date)}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Time</dt>
                    <dd className="mt-0.5 font-medium">
                        {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                    </dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Guests</dt>
                    <dd className="mt-0.5 font-medium">{booking.guests}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Total</dt>
                    <dd className="mt-0.5 font-medium">{formatMoney(booking.totalPrice)}</dd>
                </div>
            </dl>

            {booking.note && (
                <p className="mt-4 rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Note: </span>
                    {booking.note}
                </p>
            )}

            {booking.status === "Pending" && (
                <div className="mt-5 flex flex-wrap gap-3">
                    <Button disabled={busy} onClick={() => onAction(booking, "Confirmed")}>
                        {spinner ?? <Check className="size-4" />}
                        Confirm
                    </Button>
                    <Button
                        variant="outline"
                        disabled={busy}
                        className={cn("text-destructive hover:text-destructive")}
                        onClick={() => onAction(booking, "Cancelled")}
                    >
                        <X className="size-4" />
                        Decline
                    </Button>
                </div>
            )}

            {booking.status === "Confirmed" && (
                <div className="mt-5 flex flex-wrap gap-3">
                    <Button disabled={busy} onClick={() => onAction(booking, "Completed")}>
                        {spinner ?? <Check className="size-4" />}
                        Mark Completed
                    </Button>
                    <Button
                        variant="outline"
                        disabled={busy}
                        className={cn("text-destructive hover:text-destructive")}
                        onClick={() => onAction(booking, "Cancelled")}
                    >
                        <X className="size-4" />
                        Cancel Booking
                    </Button>
                </div>
            )}
        </article>
    );
}