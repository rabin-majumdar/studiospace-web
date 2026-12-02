"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, CalendarCheck, CloudOff, Inbox, Plus, Wallet } from "lucide-react";
import { toast } from "sonner";
import { HostBookingCard, type HostAction } from "@/components/dashboard/host-booking-card";
import { StatCard } from "@/components/dashboard/stat-card";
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
import { formatBookingDate, formatMoney, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Booking, BookingStatus, Studio } from "@/types";

interface DashboardData {
    studios: Studio[];
    hostBookings: Booking[];
}

type Filter = "All" | BookingStatus;

const FILTERS: Filter[] = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

const SUCCESS_MESSAGES: Record<HostAction, string> = {
    Confirmed: "Booking confirmed. The time slot is now blocked for other creators.",
    Completed: "Booking marked as completed.",
    Cancelled: "Booking cancelled.",
};

function StateBox({
    icon: Icon,
    title,
    text,
    children,
}: {
    icon: typeof Inbox;
    title: string;
    text: string;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-xl border border-dashed border-border bg-card px-6 py-14 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon className="size-7" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">{title}</h3>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">{text}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
        </div>
    );
}

function DashboardSkeleton() {
    return (
        <div className="space-y-10" aria-busy="true" aria-label="Loading your dashboard">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-32 rounded-xl" />
                ))}
            </div>
            <div className="space-y-4">
                <Skeleton className="h-8 w-72" />
                {Array.from({ length: 2 }).map((_, index) => (
                    <Skeleton key={index} className="h-44 rounded-xl" />
                ))}
            </div>
        </div>
    );
}

export function DashboardView() {
    const { user, isPending } = useAuthUser();
    const [data, setData] = useState<DashboardData | null>(null);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);
    const [filter, setFilter] = useState<Filter>("All");
    const [busyId, setBusyId] = useState<string | null>(null);
    const [toCancel, setToCancel] = useState<Booking | null>(null);

    const ready = !isPending && Boolean(user);

    useEffect(() => {
        if (!ready) return;
        let active = true;

        Promise.all([
            apiRequest<{ data: Studio[] }>("/api/studios/mine"),
            apiRequest<{ data: Booking[] }>("/api/bookings/host"),
        ])
            .then(([studios, hostBookings]) => {
                if (!active) return;
                setData({ studios: studios.data, hostBookings: hostBookings.data });
                setError("");
            })
            .catch((caught) => {
                if (!active) return;
                setError(caught instanceof Error ? caught.message : "Could not load your dashboard.");
            });

        return () => {
            active = false;
        };
    }, [ready, reloadKey]);

    const retry = () => {
        setError("");
        setData(null);
        setReloadKey((key) => key + 1);
    };

    const updateStatus = async (booking: Booking, status: HostAction) => {
        setBusyId(booking._id);
        try {
            const response = await apiRequest<{ data: Booking }>(`/api/bookings/${booking._id}/status`, {
                method: "PATCH",
                body: { status },
            });
            setData((current) =>
                current
                    ? {
                        ...current,
                        hostBookings: current.hostBookings.map((item) =>
                            item._id === booking._id ? response.data : item
                        ),
                    }
                    : current
            );
            toast.success(SUCCESS_MESSAGES[status]);
        } catch (caught) {
            toast.error(caught instanceof Error ? caught.message : "Could not update the booking.");
        } finally {
            setBusyId(null);
        }
    };

    const handleAction = (booking: Booking, status: HostAction) => {
        if (status === "Cancelled") {
            setToCancel(booking);
            return;
        }
        void updateStatus(booking, status);
    };

    const confirmCancel = () => {
        const target = toCancel;
        setToCancel(null);
        if (target) void updateStatus(target, "Cancelled");
    };

    if (!isPending && !user) {
        return (
            <StateBox icon={Inbox} title="Log in to open your dashboard" text="Your listings and booking requests live here.">
                <Link href="/login?redirect=/dashboard" className={buttonVariants()}>
                    Login
                </Link>
            </StateBox>
        );
    }

    if (error) {
        return (
            <StateBox icon={CloudOff} title="We could not load your dashboard" text={error}>
                <Button onClick={retry}>Try again</Button>
            </StateBox>
        );
    }

    if (isPending || data === null) return <DashboardSkeleton />;

    const { studios, hostBookings } = data;
    const countOf = (status: BookingStatus) => hostBookings.filter((item) => item.status === status).length;
    const earnings = hostBookings
        .filter((item) => item.status === "Completed")
        .reduce((sum, item) => sum + item.totalPrice, 0);

    const visible = filter === "All" ? hostBookings : hostBookings.filter((item) => item.status === filter);

    return (
        <div className="space-y-10">
            <div className="flex flex-wrap gap-3">
                <Link href="/add-studio" className={buttonVariants()}>
                    <Plus className="size-4" />
                    Add New Studio
                </Link>
                <Link href="/my-listings" className={buttonVariants({ variant: "outline" })}>
                    My Studio Listings
                </Link>
                <Link href="/my-bookings" className={buttonVariants({ variant: "outline" })}>
                    My Bookings
                </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard icon={Building2} label="Your studios" value={studios.length} hint="Listed on StudioSpace" />
                <StatCard
                    icon={Inbox}
                    label="Pending requests"
                    value={countOf("Pending")}
                    hint="Waiting for your answer"
                />
                <StatCard
                    icon={CalendarCheck}
                    label="Confirmed bookings"
                    value={countOf("Confirmed")}
                    hint="Upcoming sessions"
                />
                <StatCard
                    icon={Wallet}
                    label="Earnings"
                    value={formatMoney(earnings)}
                    hint="From completed bookings"
                />
            </div>

            <section aria-labelledby="requests-heading">
                <h2 id="requests-heading" className="text-2xl font-bold tracking-tight">
                    Booking requests for your studios
                </h2>

                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter bookings by status">
                    {FILTERS.map((item) => {
                        const count = item === "All" ? hostBookings.length : countOf(item);
                        const selected = filter === item;
                        return (
                            <button
                                key={item}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => setFilter(item)}
                                className={cn(
                                    "rounded-full border px-4 py-1.5 text-sm transition-colors",
                                    selected
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground"
                                )}
                            >
                                {item} ({count})
                            </button>
                        );
                    })}
                </div>

                <div className="mt-6 space-y-4">
                    {hostBookings.length === 0 ? (
                        studios.length === 0 ? (
                            <StateBox
                                icon={Building2}
                                title="List a studio to start receiving bookings"
                                text="Once creators book your space, their requests will appear here for you to confirm."
                            >
                                <Link href="/add-studio" className={buttonVariants()}>
                                    Add New Studio
                                </Link>
                            </StateBox>
                        ) : (
                            <StateBox
                                icon={Inbox}
                                title="No booking requests yet"
                                text="Your studios are live. New requests will show up here as soon as creators book them."
                            >
                                <Link href="/my-listings" className={buttonVariants()}>
                                    View My Listings
                                </Link>
                            </StateBox>
                        )
                    ) : visible.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted-foreground">
                            No {filter.toLowerCase()} bookings right now.
                        </p>
                    ) : (
                        visible.map((booking) => (
                            <HostBookingCard
                                key={booking._id}
                                booking={booking}
                                busy={busyId === booking._id}
                                onAction={handleAction}
                            />
                        ))
                    )}
                </div>
            </section>

            <AlertDialog open={toCancel !== null} onOpenChange={(open) => !open && setToCancel(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            {toCancel?.status === "Pending" ? "Decline this request?" : "Cancel this booking?"}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            {toCancel
                                ? `${toCancel.bookerName} booked ${toCancel.studioTitle} on ${formatBookingDate(toCancel.date)}, ${formatTime(toCancel.startTime)} - ${formatTime(toCancel.endTime)}. They will see the booking as Cancelled.`
                                : ""}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Go Back</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmCancel}>
                            {toCancel?.status === "Pending" ? "Yes, Decline" : "Yes, Cancel It"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}