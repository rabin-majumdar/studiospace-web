"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, CloudOff, MapPin, Pencil, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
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
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthUser } from "@/hooks/use-auth-user";
import { apiRequest } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import type { Studio } from "@/types";

function StateBox({
    icon: Icon,
    title,
    text,
    children,
}: {
    icon: typeof Building2;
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

function ListingsSkeleton() {
    return (
        <div className="space-y-4" aria-busy="true" aria-label="Loading your listings">
            {Array.from({ length: 3 }).map((_, index) => (
                <div
                    key={index}
                    className="flex flex-col overflow-hidden rounded-xl border border-border bg-card sm:flex-row"
                >
                    <Skeleton className="aspect-video w-full rounded-none sm:aspect-auto sm:w-56" />
                    <div className="flex-1 space-y-4 p-5">
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-10 w-48" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function MyListingsView() {
    const { user, isPending } = useAuthUser();
    const [studios, setStudios] = useState<Studio[] | null>(null);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);
    const [toDelete, setToDelete] = useState<Studio | null>(null);
    const [deleting, setDeleting] = useState(false);

    const ready = !isPending && Boolean(user);

    useEffect(() => {
        if (!ready) return;
        let active = true;

        apiRequest<{ data: Studio[] }>("/api/studios/mine")
            .then((response) => {
                if (!active) return;
                setStudios(response.data);
                setError("");
            })
            .catch((caught) => {
                if (!active) return;
                setError(caught instanceof Error ? caught.message : "Could not load your listings.");
            });

        return () => {
            active = false;
        };
    }, [ready, reloadKey]);

    const retry = () => {
        setError("");
        setStudios(null);
        setReloadKey((key) => key + 1);
    };

    const confirmDelete = async () => {
        const target = toDelete;
        if (!target) return;

        setDeleting(true);
        try {
            await apiRequest(`/api/studios/${target._id}`, { method: "DELETE" });
            setStudios((current) => (current ? current.filter((item) => item._id !== target._id) : current));
            toast.success("Studio deleted successfully.");
        } catch (caught) {
            toast.error(caught instanceof Error ? caught.message : "Could not delete this studio.");
        } finally {
            setDeleting(false);
            setToDelete(null);
        }
    };

    if (!isPending && !user) {
        return (
            <StateBox icon={Building2} title="Log in to see your listings" text="Your studios are saved to your account.">
                <Link href="/login?redirect=/my-listings" className={buttonVariants()}>
                    Login
                </Link>
            </StateBox>
        );
    }

    if (error) {
        return (
            <StateBox icon={CloudOff} title="We could not load your listings" text={error}>
                <Button onClick={retry}>Try again</Button>
            </StateBox>
        );
    }

    if (isPending || studios === null) return <ListingsSkeleton />;

    if (studios.length === 0) {
        return (
            <StateBox
                icon={Building2}
                title="You have not listed a studio yet"
                text="List your first space and let creators find and book it."
            >
                <Link href="/add-studio" className={buttonVariants()}>
                    Add New Studio
                </Link>
            </StateBox>
        );
    }

    return (
        <>
            <div className="space-y-4">
                {studios.map((studio) => (
                    <article
                        key={studio._id}
                        className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm sm:flex-row"
                    >
                        <div className="relative aspect-video w-full shrink-0 sm:aspect-auto sm:w-56">
                            <Image
                                src={studio.imageUrl}
                                alt={studio.title}
                                fill
                                sizes="(min-width: 640px) 224px, 100vw"
                                className="object-cover"
                            />
                        </div>

                        <div className="flex flex-1 flex-col gap-4 p-5">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-lg font-semibold">
                                        <Link href={`/studios/${studio._id}`} className="hover:underline">
                                            {studio.title}
                                        </Link>
                                    </h3>
                                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                                        <MapPin className="size-4 shrink-0" />
                                        {studio.location}
                                    </p>
                                </div>
                                <Badge>{studio.category}</Badge>
                            </div>

                            <dl className="grid gap-4 text-sm sm:grid-cols-3">
                                <div>
                                    <dt className="text-muted-foreground">Rate</dt>
                                    <dd className="mt-0.5 font-medium">${studio.hourlyRate} / hr</dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Capacity</dt>
                                    <dd className="mt-0.5 font-medium">{studio.maxCapacity} guests</dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Rating</dt>
                                    <dd className="mt-0.5 flex items-center gap-1 font-medium">
                                        <Star className="size-4 fill-primary text-primary" />
                                        {studio.reviewCount > 0 ? studio.rating.toFixed(1) : "New"}
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-auto flex flex-wrap gap-3">
                                <Link
                                    href={`/studios/edit/${studio._id}`}
                                    className={buttonVariants({ variant: "outline" })}
                                >
                                    <Pencil className="size-4" />
                                    Update
                                </Link>
                                <Button
                                    variant="outline"
                                    className={cn("text-destructive hover:text-destructive")}
                                    onClick={() => setToDelete(studio)}
                                >
                                    <Trash2 className="size-4" />
                                    Delete
                                </Button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <AlertDialog
                open={toDelete !== null}
                onOpenChange={(open) => {
                    if (!open && !deleting) setToDelete(null);
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete this studio?</AlertDialogTitle>
                        <AlertDialogDescription>
                            {toDelete
                                ? `${toDelete.title} will be removed from StudioSpace for good. This cannot be undone.`
                                : ""}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleting}>Keep Studio</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete} disabled={deleting}>
                            Yes, Delete It
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}