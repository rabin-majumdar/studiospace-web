"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarX, CloudOff } from "lucide-react";
import { toast } from "sonner";
import { BookingCard } from "@/components/booking/booking-card";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthUser } from "@/hooks/use-auth-user";
import { apiRequest } from "@/lib/api-client";
import { formatBookingDate, formatTime } from "@/lib/format";
import type { Booking } from "@/types";

function StateBox({
    icon: Icon,
    title,
    text,
    children,
}: {
    icon: typeof CalendarX;
    title: string;
    text: string;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon className="size-7" />
            </span>
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">{text}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
        </div>
    );
}

function BookingsSkeleton() {
    return (
        <div className="space-y-4" aria-busy="true" aria-label="Loading your bookings">
            {Array.from({ length: 3 }).map((_, index) => (
                <div
                    key={index}
                    className="flex flex-col overflow-hidden rounded-xl border border-border bg-card sm:flex-row"
                >
                    <Skeleton className="aspect-video w-full rounded-none sm:aspect-auto sm:w-56" />
                    <div className="flex-1 space-y-4 p-5">
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function MyBookingsView() {
    const { user, isPending } = useAuthUser();
    const [bookings, setBookings] = useState<Booking[] | null>(null);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);
    const [toCancel, setToCancel] = useState<Booking | null>(null);
    const [cancelling, setCancelling] = useState(false);

    const ready = !isPending && Boolean(user);

    useEffect(() => {
        if (!ready) return;
        let active = true;

        apiRequest<{ data: Booking[] }>("/api/bookings/mine")
            .then((response) => {
                if (!active) return;
                setBookings(response.data);
                setError("");
            })
            .catch((caught) => {
                if (!active) return;
                setError(caught instanceof Error ? caught.message : "Could not load your bookings.");
            });

        return () => {
            active = false;
        };
    }, [ready, reloadKey]);

    const retry = () => {
        setError("");
        setBookings(null);
        setReloadKey((key) => key + 1);
    };

    const confirmCancel = async () => {
        const target = toCancel;
        if (!target) return;

        setCancelling(true);
        try {
            await apiRequest(`/api/bookings/${target._id}/cancel`, { method: "PATCH" });
            setBookings((current) =>
                current
                    ? current.map((item) =>
                        item._id === target._id ? { ...item, status: "Cancelled" } : item
                    )
                    : current
            );
            toast.success("Your booking has been cancelled.");
        } catch (caught) {
            toast.error(caught instanceof Error ? caught.message : "Could not cancel this booking.");
        } finally {
            setCancelling(false);
            setToCancel(null);
        }
    };

    if (!isPending && !user) {
        return (
            <StateBox
                icon={CalendarX}
                title="Log in to see your bookings"
                text="Your bookings are saved to your account."
            >
                <Link href="/login?redirect=/my-bookings" className={buttonVariants()}>
                    Login
                </Link>
            </StateBox>
        );
    }

    if (error) {
        return (
            <StateBox
                icon={CloudOff}
                title="We could not load your bookings"
                text={error}
            >
                <Button onClick={retry}>Try again</Button>
            </StateBox>
        );
    }

    if (isPending || bookings === null) return <BookingsSkeleton />;

    if (bookings.length === 0) {
        return (
            <StateBox
                icon={CalendarX}
                title="No bookings yet"
                text="When you book a studio, your requests and their status will show up here."
            >
                <Link href="/studios" className={buttonVariants()}>
                    Explore Studios
                </Link>
            </StateBox>
        );
    }

    return (
        <>
            <div className="space-y-4">
                {bookings.map((booking) => (
                    <BookingCard key={booking._id} booking={booking} onCancel={setToCancel} />
                ))}
            </div>

            <AlertDialog
                open={toCancel !== null}
                onOpenChange={(open) => {
                    if (!open && !cancelling) setToCancel(null);
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Cancel this booking?</AlertDialogTitle>
                        <AlertDialogDescription>
                            {toCancel
                                ? `${toCancel.studioTitle} on ${formatBookingDate(toCancel.date)}, ${formatTime(toCancel.startTime)} - ${formatTime(toCancel.endTime)}. This cannot be undone.`
                                : ""}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={cancelling}>Keep Booking</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmCancel} disabled={cancelling}>
                            Yes, Cancel It
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}