"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { GoogleButton } from "@/components/auth/google-button";
import { PasswordInput } from "@/components/auth/password-input";
import { PasswordRules } from "@/components/auth/password-rules";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { isPasswordValid, isValidEmail, isValidUrl } from "@/lib/validation";

type FieldErrors = { name?: string; email?: string; photo?: string; password?: string };

export function RegisterForm() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<FieldErrors>({});
    const [formError, setFormError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setFormError("");

        const nextErrors: FieldErrors = {};
        if (name.trim().length < 2) nextErrors.name = "Enter your full name.";
        if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address.";
        if (photoUrl.trim() && !isValidUrl(photoUrl.trim())) {
            nextErrors.photo = "Enter a valid image link starting with https://";
        }
        if (!isPasswordValid(password)) nextErrors.password = "Your password must meet every requirement below.";
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        setLoading(true);
        const { error } = await authClient.signUp.email({
            name: name.trim(),
            email: email.trim(),
            password,
            image: photoUrl.trim() || undefined,
        });

        if (error) {
            const message = error.message || "Could not create your account. Please try again.";
            setFormError(message);
            toast.error(message);
            setLoading(false);
            return;
        }

        await authClient.signOut();
        toast.success("Account created! Please log in to continue.");
        router.push("/login");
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
                    <Label htmlFor="name">Full name</Label>
                    <Input
                        id="name"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                </div>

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
                    <Label htmlFor="photo">Photo URL (optional)</Label>
                    <Input
                        id="photo"
                        placeholder="https://example.com/your-photo.jpg"
                        value={photoUrl}
                        onChange={(event) => setPhotoUrl(event.target.value)}
                        aria-invalid={Boolean(errors.photo)}
                    />
                    {errors.photo && <p className="text-sm text-destructive">{errors.photo}</p>}
                </div>

                <div className="space-y-3">
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <PasswordInput
                            id="password"
                            autoComplete="new-password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            aria-invalid={Boolean(errors.password)}
                        />
                        {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                    </div>
                    <PasswordRules password={password} />
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="size-4 animate-spin" />}
                    Register
                </Button>
            </form>

            <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                or
                <span className="h-px flex-1 bg-border" />
            </div>

            <GoogleButton redirectTo="/" />

            <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-foreground underline-offset-4 hover:underline">
                    Login
                </Link>
            </p>
        </div>
    );
}