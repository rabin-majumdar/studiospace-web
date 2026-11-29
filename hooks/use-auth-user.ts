"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { endServerSession, startServerSession } from "@/lib/server-session";
import type { AuthUser } from "@/types";

export function useAuthUser() {
    const router = useRouter();
    const { data, isPending: sessionPending } = authClient.useSession();
    const [syncedEmail, setSyncedEmail] = useState<string | null>(null);

    const user: AuthUser | null = data?.user
        ? { name: data.user.name, email: data.user.email, image: data.user.image }
        : null;
    const email = user?.email ?? null;

    useEffect(() => {
        if (!email) return;
        let active = true;
        startServerSession(email)
            .catch(() => undefined)
            .finally(() => {
                if (active) setSyncedEmail(email);
            });
        return () => {
            active = false;
        };
    }, [email]);

    const logout = async () => {
        await authClient.signOut();
        await endServerSession();
        toast.success("You have been logged out.");
        router.push("/");
        router.refresh();
    };

    return {
        user,
        isPending: sessionPending || (email !== null && syncedEmail !== email),
        logout,
    };
}