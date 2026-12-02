"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, RotateCcw, TriangleAlert } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <TriangleAlert className="size-8" />
            </span>
            <h1 className="mt-6 text-3xl font-bold tracking-tight">Something went wrong on set</h1>
            <p className="mt-3 leading-relaxed text-muted-foreground">
                We hit an unexpected problem while loading this page. Try again, or head back home and
                pick up where you left off.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button size="lg" onClick={reset}>
                    <RotateCcw className="size-4" />
                    Try again
                </Button>
                <Link href="/" className={buttonVariants({ size: "lg", variant: "outline" })}>
                    <Home className="size-4" />
                    Return to Home
                </Link>
            </div>
        </section>
    );
}