import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { MyListingsView } from "@/components/studio/my-listings-view";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "My Studio Listings" };

export default function MyListingsPage() {
    return (
        <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">My Studio Listings</h1>
                        <p className="mt-3 leading-relaxed text-muted-foreground">
                            Update your prices and details, or remove a studio you no longer rent out.
                        </p>
                    </div>
                    <Link href="/add-studio" className={buttonVariants()}>
                        <Plus className="size-4" />
                        Add New Studio
                    </Link>
                </header>
                <MyListingsView />
            </div>
        </section>
    );
}