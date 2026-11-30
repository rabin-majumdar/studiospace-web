import type { Metadata } from "next";
import { MyBookingsView } from "@/components/booking/my-bookings-view";

export const metadata: Metadata = { title: "My Bookings" };

export default function MyBookingsPage() {
    return (
        <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">My Bookings</h1>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                        Track every request you have sent. Pending bookings can be cancelled until the host
                        confirms them.
                    </p>
                </header>
                <MyBookingsView />
            </div>
        </section>
    );
}