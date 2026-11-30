import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { StatusBadge } from "@/components/booking/status-badge";
import { Button } from "@/components/ui/button";
import { formatBookingDate, formatMoney, formatTime } from "@/lib/format";
import type { Booking } from "@/types";

interface BookingCardProps {
    booking: Booking;
    onCancel: (booking: Booking) => void;
}

export function BookingCard({ booking, onCancel }: BookingCardProps) {
    return (
        <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm sm:flex-row">
            <div className="relative aspect-video w-full shrink-0 sm:aspect-auto sm:w-56">
                <Image
                    src={booking.studioImage}
                    alt={booking.studioTitle}
                    fill
                    sizes="(min-width: 640px) 224px, 100vw"
                    className="object-cover"
                />
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h3 className="text-lg font-semibold">
                            <Link href={`/studios/${booking.studioId}`} className="hover:underline">
                                {booking.studioTitle}
                            </Link>
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                            <MapPin className="size-4 shrink-0" />
                            {booking.studioLocation}
                        </p>
                    </div>
                    <StatusBadge status={booking.status} />
                </div>

                <dl className="grid gap-4 text-sm sm:grid-cols-3">
                    <div>
                        <dt className="text-muted-foreground">Date</dt>
                        <dd className="mt-0.5 font-medium">{formatBookingDate(booking.date)}</dd>
                    </div>
                    <div>
                        <dt className="text-muted-foreground">Time</dt>
                        <dd className="mt-0.5 font-medium">
                            {formatTime(booking.startTime)} - {formatTime(booking.endTime)} ({booking.hours}{" "}
                            {booking.hours === 1 ? "hr" : "hrs"})
                        </dd>
                    </div>
                    <div>
                        <dt className="text-muted-foreground">Total</dt>
                        <dd className="mt-0.5 font-medium">
                            {formatMoney(booking.totalPrice)}
                            <span className="font-normal text-muted-foreground">
                                {" "}
                                + {formatMoney(booking.securityDeposit)} deposit
                            </span>
                        </dd>
                    </div>
                </dl>

                {booking.status === "Pending" && (
                    <div className="mt-auto">
                        <Button variant="outline" onClick={() => onCancel(booking)}>
                            Cancel Booking
                        </Button>
                    </div>
                )}
            </div>
        </article>
    );
}