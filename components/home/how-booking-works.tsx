import { BadgeCheck, CalendarClock, Clapperboard, Search, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
    {
        icon: Search,
        title: "Discover Spaces",
        text: "Filter studios by category, location and price to find a room that matches your project.",
    },
    {
        icon: CalendarClock,
        title: "Select Shoot Hours",
        text: "Pick your date and time slot. Confirmed hours are blocked, so you only see what is open.",
    },
    {
        icon: BadgeCheck,
        title: "Book Instantly",
        text: "Send your request in one step. The total, deposit and hours are shown before you confirm.",
    },
    {
        icon: Clapperboard,
        title: "Create & Produce",
        text: "Arrive, set up and focus on the work. Your host has the space ready for you.",
    },
];

export function HowBookingWorks() {
    return (
        <section className="bg-muted/50 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    className="mb-12"
                    eyebrow="How booking works"
                    title="From idea to the studio in four steps"
                    description="No endless messages and no surprise fees. Booking a space takes a few minutes."
                />

                <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {STEPS.map(({ icon: Icon, title, text }, index) => (
                        <li
                            key={title}
                            className="relative h-full rounded-xl border border-border bg-card p-6"
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <span className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                    <Icon className="size-6" />
                                </span>
                                <span className="text-4xl font-bold text-muted-foreground/30">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold">{title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}