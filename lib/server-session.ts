export const BROWSER_API_BASE = "/backend";

let pending: { email: string; promise: Promise<void> } | null = null;

export function startServerSession(email: string): Promise<void> {
    if (pending?.email === email) return pending.promise;

    const promise = fetch(`${BROWSER_API_BASE}/api/auth/session`, {
        method: "POST",
        credentials: "include",
    }).then((response) => {
        if (!response.ok) throw new Error("Could not start the secure session");
    });

    pending = { email, promise };
    promise.catch(() => {
        if (pending?.promise === promise) pending = null;
    });
    return promise;
}

export async function endServerSession(): Promise<void> {
    pending = null;
    await fetch(`${BROWSER_API_BASE}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
    }).catch(() => undefined);
}