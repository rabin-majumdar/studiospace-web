import { BROWSER_API_BASE } from "@/lib/server-session";

export interface FieldError {
    field: string;
    message: string;
}

export class ApiRequestError extends Error {
    status: number;
    fieldErrors: FieldError[];

    constructor(message: string, status: number, fieldErrors: FieldError[] = []) {
        super(message);
        this.name = "ApiRequestError";
        this.status = status;
        this.fieldErrors = fieldErrors;
    }
}

interface RequestOptions {
    method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
    body?: unknown;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const hasBody = options.body !== undefined;

    const response = await fetch(`${BROWSER_API_BASE}${path}`, {
        method: options.method ?? "GET",
        credentials: "include",
        headers: hasBody ? { "Content-Type": "application/json" } : undefined,
        body: hasBody ? JSON.stringify(options.body) : undefined,
    });

    const json = (await response.json().catch(() => null)) as {
        message?: string;
        errors?: FieldError[];
    } | null;

    if (!response.ok) {
        throw new ApiRequestError(
            json?.message ?? "Something went wrong. Please try again.",
            response.status,
            json?.errors ?? []
        );
    }

    return json as T;
}