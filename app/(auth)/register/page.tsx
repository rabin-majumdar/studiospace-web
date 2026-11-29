import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
    return (
        <AuthShell
            title="Create your account"
            subtitle="Join StudioSpace to discover studios or list your own space."
            footer="By registering you agree to our Terms of Service and Privacy Policy."
        >
            <RegisterForm />
        </AuthShell>
    );
}