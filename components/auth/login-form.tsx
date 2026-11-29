"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { GoogleButton } from "@/components/auth/google-button";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { startServerSession } from "@/lib/server-session";
import { getSafeRedirect, isValidEmail } from "@/lib/validation";

export function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectTo = getSafeRedirect(searchParams.get("redirect"));

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const [formError, setFormError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setFormError("");

        const nextErrors: { email?: string; password?: string } = {};
        if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address.";
        if (!password) nextErrors.password = "Enter your password.";
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        setLoading(true);
        const { data, error } = await authClient.signIn.email({ email: email.trim(), password });

        if (error || !data) {
            const message = error?.message || "Invalid email or password.";
            setFormError(message);
            toast.error(message);
            setLoading(false);
            return;
        }

        try {
            await startServerSession(data.user.email);
        } catch {
            toast.error("Signed in, but the secure session could not start. Please refresh the page.");
        }

        toast.success("Welcome back to StudioSpace!");
        router.replace(redirectTo);
        router.refresh();
    };

    return (
        <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {formError && (
                    <div role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {formError}
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                        <button
                            type="button"
                            onClick={() => toast.info("Password reset is not available yet. Please try logging in with Google.")}
                            className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                        >
                            Forgot password?
                        </button>
                    </div>
                    <PasswordInput
                        id="password"
                        autoComplete="current-password"
                        placeholder="Your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        aria-invalid={Boolean(errors.password)}
                    />
                    {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="size-4 animate-spin" />}
                    Login
                </Button>
            </form>

            <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                or
                <span className="h-px flex-1 bg-border" />
            </div>

            <GoogleButton redirectTo={redirectTo} />

            <p className="text-center text-sm text-muted-foreground">
                New to StudioSpace?{" "}
                <Link href="/register" className="font-semibold text-foreground underline-offset-4 hover:underline">
                    Create an account
                </Link>
            </p>
        </div>
    );
}