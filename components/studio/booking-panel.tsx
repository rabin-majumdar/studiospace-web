"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CalendarCheck, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import { BookingModal } from "@/components/booking/booking-modal";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuthUser } from "@/hooks/use-auth-user";
import type { Studio } from "@/types";

export function BookingPanel({ studio }: { studio: Studio }) {
    const router = useRouter();
    const pathname = usePathname();
    const { user, isPending } = useAuthUser();
    const [open, setOpen] = useState(false);
    const isOwner = user?.email === studio.ownerEmail;

    const handleBook = () => {
        if (!user) {
            toast.info("Please log in to book this workspace.");
            router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
            return;
        }
        setOpen(true);
    };

    return (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:sticky lg:top-24">
            <p className="text-3xl font-bold">
                ${studio.hourlyRate}
                <span className="text-base font-medium text-muted-foreground"> / hr</span>
            </p>

            <dl className="mt-5 space-y-3 border-y border-border py-5 text-sm">
                <div className="flex items-center justify-between">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                        <ShieldCheck className="size-4" /> Security deposit
                    </dt>
                    <dd className="font-semibold">${studio.securityDeposit}</dd>
                </div>
                <div className="flex items-center justify-between">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                        <Users className="size-4" /> Max capacity
                    </dt>
                    <dd className="font-semibold">{studio.maxCapacity} guests</dd>
                </div>
            </dl>

            {isOwner ? (
                <Link
                    href={`/studios/edit/${studio._id}`}
                    className={buttonVariants({ size: "lg", variant: "outline", className: "mt-6 w-full" })}
                >
                    This is your listing: Edit
                </Link>
            ) : (
                <Button size="lg" className="mt-6 w-full" onClick={handleBook} disabled={isPending}>
                    <CalendarCheck className="size-4" />
                    Book Workspace Now
                </Button>
            )}

            <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
                Your request stays Pending until the host confirms it.
            </p>

            {!isOwner && <BookingModal studio={studio} open={open} onOpenChange={setOpen} />}
        </div>
    );
}