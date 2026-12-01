import type { Metadata } from "next";
import { StudioForm } from "@/components/studio/studio-form";

export const metadata: Metadata = { title: "Add New Studio" };

export default function AddStudioPage() {
    return (
        <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Add New Studio</h1>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                        Share the details of your space. Clear photos, honest amenities and a fair price get
                        booked fastest.
                    </p>
                </header>
                <StudioForm mode="create" />
            </div>
        </section>
    );
}