import Link from "next/link";
import { Camera, Clapperboard, Mic, Music, Palette, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { CATEGORIES, categoryHref } from "@/constants/categories";

const CATEGORY_META: Record<string, { icon: LucideIcon; text: string }> = {
    "Photo Studio": { icon: Camera, text: "Cyc walls, daylight lofts and portrait rooms" },
    "Film Stage": { icon: Clapperboard, text: "Soundproof stages and set houses for film shoots" },
    "Podcast Lounge": { icon: Mic, text: "Treated rooms with broadcast microphones" },
    "Music Suite": { icon: Music, text: "Vocal booths, live rooms and mixing suites" },
    Workshop: { icon: Palette, text: "Ceramics, painting and print studios" },
};

export function CategoriesSection() {
    return (
        <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    className="mb-12"
                    eyebrow="Categories"
                    title="Browse by studio type"
                    description="Pick the kind of space your project needs and see only the studios that fit."
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {CATEGORIES.map(({ label, value }) => {
                        const meta = CATEGORY_META[value];
                        const Icon = meta.icon;
                        return (
                            <Link
                                key={value}
                                href={categoryHref(value)}
                                className="group flex h-full flex-col items-start gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md"
                            >
                                <span className="flex size-12 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                    <Icon className="size-6" />
                                </span>
                                <div>
                                    <h3 className="text-lg font-semibold">{label}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{meta.text}</p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}