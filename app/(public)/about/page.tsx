import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Handshake, Palette, Tag, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { CtaBand } from "@/components/layout/cta-band";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "StudioSpace is a peer-to-peer marketplace that connects creators with photography studios, film stages, podcast lounges, music suites and art workshops.",
};

const VALUES: { icon: LucideIcon; title: string; text: string }[] = [
    {
        icon: Tag,
        title: "Transparent pricing",
        text: "Hourly rates, deposits and totals are shown before you send a request, so there are no surprises.",
    },
    {
        icon: BadgeCheck,
        title: "Verified people",
        text: "Hosts and creators sign in with verified accounts, so every booking has a real person behind it.",
    },
    {
        icon: Handshake,
        title: "Fair for both sides",
        text: "Hosts confirm every request and creators see availability live, so nobody is double booked.",
    },
    {
        icon: Palette,
        title: "Built for makers",
        text: "From a cyc wall for a lookbook to a vocal booth for an EP, every space is listed for creative work.",
    },
];

const STACK = [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "BetterAuth",
    "Express",
    "MongoDB",
    "JWT cookies",
];

export default function AboutPage() {
    return (
        <>
            <header className="mx-auto max-w-3xl px-4 pb-4 pt-16 text-center sm:px-6">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                    Rooms for people who make things
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    StudioSpace is a peer-to-peer marketplace that connects creators with the spaces they
                    need, and gives studio owners a simple way to share them.
                </p>
            </header>

            <section className="py-16 sm:py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
                        <Image
                            src="https://images.pexels.com/photos/4170572/pexels-photo-4170572.jpeg?auto=compress&cs=tinysrgb&w=1400"
                            alt="A videographer operating a professional camera in a studio"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <SectionHeading
                            align="left"
                            eyebrow="Our mission"
                            title="Make the right room easy to find and easy to book"
                        />
                        <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                            <p>
                                Finding a good studio usually means long message threads, unclear prices and a
                                guess about whether the hours are free. Meanwhile, plenty of well-equipped rooms
                                sit empty between bookings.
                            </p>
                            <p>
                                StudioSpace puts both sides in one place. Creators search by category, price and
                                location, check live availability and send a request in minutes. Hosts list their
                                space once and manage every request from a single dashboard.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-muted/50 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        className="mb-12"
                        eyebrow="What we stand for"
                        title="Four principles behind every booking"
                    />
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {VALUES.map(({ icon: Icon, title, text }) => (
                            <div key={title} className="h-full rounded-xl border border-border bg-card p-6">
                                <span className="mb-4 flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                                    <Icon className="size-5" />
                                </span>
                                <h3 className="font-semibold">{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 sm:py-20">
                <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Under the hood"
                        title="Built with a modern stack"
                        description="StudioSpace is a full-stack application with a Next.js front end and an Express and MongoDB API."
                    />
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                        {STACK.map((item) => (
                            <Badge key={item} variant="secondary" className="px-3 py-1 text-sm">
                                {item}
                            </Badge>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBand
                title="Find your next room or share your own"
                text="Join creators and hosts who are making studio time simpler."
            />
        </>
    );
}