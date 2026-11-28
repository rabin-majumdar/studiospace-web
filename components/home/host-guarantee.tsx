import Link from "next/link";
import { BadgeCheck, Headset, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ASSURANCES: { icon: LucideIcon; title: string; text: string }[] = [
    {
        icon: ShieldCheck,
        title: "Liability Protection",
        text: "Every confirmed booking is backed by damage and liability protection for hosts and creators.",
    },
    {
        icon: BadgeCheck,
        title: "Verified Profiles",
        text: "Hosts and creators sign in with verified accounts, so you always know who you are working with.",
    },
    {
        icon: Wrench,
        title: "Equipment Safety",
        text: "Hosts list the gear in every space and keep it inspected, so what you see is what you get.",
    },
    {
        icon: Headset,
        title: "24/7 Host Support",
        text: "Our team is available around the clock for booking changes, access problems and on-set questions.",
    },
];

export function HostGuarantee() {
    return (
        <section className="py-16 sm:py-20">
            <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
                <div>
                    <SectionHeading
                        align="left"
                        eyebrow="Host guarantee"
                        title="Book and host with confidence"
                        description="StudioSpace looks after both sides of every booking, so creators can focus on the work and hosts can focus on their space."
                    />
                    <Link href="/add-studio" className={cn(buttonVariants({ size: "lg" }), "mt-8")}>
                        Become a Host
                    </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {ASSURANCES.map(({ icon: Icon, title, text }) => (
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
    );
}