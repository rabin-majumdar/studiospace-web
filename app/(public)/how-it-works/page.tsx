import type { Metadata } from "next";
import { Building2, CalendarCheck, ChevronDown, Inbox, Star, type LucideIcon } from "lucide-react";
import { HowBookingWorks } from "@/components/home/how-booking-works";
import { SectionHeading } from "@/components/home/section-heading";
import { CtaBand } from "@/components/layout/cta-band";

export const metadata: Metadata = {
    title: "How It Works",
    description:
        "See how creators book studios and how hosts manage requests on StudioSpace, from the first search to the last session.",
};

const HOST_STEPS: { icon: LucideIcon; title: string; text: string }[] = [
    {
        icon: Building2,
        title: "List Your Space",
        text: "Add photos, amenities, an hourly rate and a security deposit. It takes a few minutes.",
    },
    {
        icon: Inbox,
        title: "Review Requests",
        text: "Booking requests land in your dashboard with the date, hours, guest count and a note.",
    },
    {
        icon: CalendarCheck,
        title: "Confirm the Slot",
        text: "Confirm a request and that time is blocked for everyone else. Overlapping requests are rejected.",
    },
    {
        icon: Star,
        title: "Host and Earn Reviews",
        text: "Mark the booking completed after the session and build your rating with every booking.",
    },
];

const FAQS = [
    {
        question: "Is it free to browse and search studios?",
        answer:
            "Yes. You can explore every studio, its photos, amenities and reviews without an account. You only need to log in when you want to book or list a space.",
    },
    {
        question: "What happens after I send a booking request?",
        answer:
            "Your request is saved as Pending. The host reviews it from their dashboard and either confirms or declines it. You can follow the status on your My Bookings page.",
    },
    {
        question: "Can I cancel a booking?",
        answer:
            "You can cancel any Pending request from My Bookings. Once the host has confirmed a booking, contact the host to cancel it.",
    },
    {
        question: "Can two people book the same hours?",
        answer:
            "Requests can be sent for any open hours, but only one booking can be confirmed for a time slot. If a request overlaps a confirmed booking, the host cannot confirm it and you will see the clash clearly.",
    },
    {
        question: "What is the security deposit?",
        answer:
            "Each host sets a security deposit for their space. It is shown on the studio page and in your booking summary before you send a request.",
    },
    {
        question: "How many guests can I bring?",
        answer:
            "Every studio lists a maximum capacity. The booking form will not let you request more guests than the studio allows.",
    },
];

export default function HowItWorksPage() {
    return (
        <>
            <header className="mx-auto max-w-3xl px-4 pb-4 pt-16 text-center sm:px-6">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">How StudioSpace works</h1>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    Whether you are looking for a room or renting one out, here is what to expect from your
                    first search to your last session.
                </p>
            </header>

            <HowBookingWorks />

            <section className="py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        className="mb-12"
                        eyebrow="For hosts"
                        title="Turn your space into a studio people book"
                        description="Hosts stay in control of who comes in and when."
                    />
                    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {HOST_STEPS.map(({ icon: Icon, title, text }, index) => (
                            <li key={title} className="h-full rounded-xl border border-border bg-card p-6">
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

            <section className="bg-muted/50 py-16 sm:py-20">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        className="mb-10"
                        eyebrow="FAQ"
                        title="Questions creators and hosts ask"
                        description="Straight answers about bookings, cancellations and deposits."
                    />
                    <div className="space-y-3">
                        {FAQS.map(({ question, answer }) => (
                            <details key={question} className="group rounded-xl border border-border bg-card p-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                                    {question}
                                    <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
                                </summary>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBand
                title="Ready for your next session?"
                text="Find a studio that fits your project, or put your own space to work."
            />
        </>
    );
}