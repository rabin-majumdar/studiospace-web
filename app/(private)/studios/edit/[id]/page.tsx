import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudioForm } from "@/components/studio/studio-form";
import { fetchStudio } from "@/lib/api";

export const metadata: Metadata = { title: "Update Studio" };

export default async function EditStudioPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const studio = await fetchStudio(id);
    if (!studio) notFound();

    return (
        <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Update Studio</h1>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                        Changes appear on your public listing as soon as you save.
                    </p>
                </header>
                <StudioForm mode="edit" studio={studio} />
            </div>
        </section>
    );
}