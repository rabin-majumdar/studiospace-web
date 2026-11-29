import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
    return (
        <AuthShell
            title="Welcome back"
            subtitle="Log in to book studios, manage your listings and track your bookings."
            footer="Your account keeps your bookings and listings in one place."
        >
            <Suspense fallback={<Skeleton className="h-80 w-full" />}>
                <LoginForm />
            </Suspense>
        </AuthShell>
    );
}