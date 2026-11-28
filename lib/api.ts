import type { StudiosResponse } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export async function fetchStudios(query = ""): Promise<StudiosResponse> {
    const response = await fetch(`${API_URL}/api/studios${query}`, {
        next: { revalidate: 30 },
    });

    if (!response.ok) {
        throw new Error(`Failed to load studios (${response.status})`);
    }

    return response.json();
}