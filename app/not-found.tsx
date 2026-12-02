import type { Metadata } from "next";
import Link from "next/link";
import { Home, Search } from "lucide-react";
import { StudioIllustration } from "@/components/layout/studio-illustration";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
    return (
        <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
            <StudioIllustration className="w-full max-w-md" />
            <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
                This scene is not on the schedule
            </h1>
            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                The page you are looking for was moved, removed or never existed. Head back to the main
                set and keep creating.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/" className={buttonVariants({ size: "lg" })}>
                    <Home className="size-4" />
                    Return to Home
                </Link>
                <Link href="/studios" className={buttonVariants({ size: "lg", variant: "outline" })}>
                    <Search className="size-4" />
                    Explore Studios
                </Link>
            </div>
        </section>
    );
}