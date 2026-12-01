import type { Studio, StudiosResponse } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export async function fetchStudios(query = ""): Promise<StudiosResponse> {
    const response = await fetch(`${API_URL}/api/studios${query}`, { cache: "no-store" });

    if (!response.ok) {
        throw new Error(`Failed to load studios (${response.status})`);
    }

    return response.json();
}

export async function fetchStudio(id: string): Promise<Studio | null> {
    const response = await fetch(`${API_URL}/api/studios/${id}`, { cache: "no-store" });

    if (response.status === 404 || response.status === 400) return null;
    if (!response.ok) {
        throw new Error(`Failed to load the studio (${response.status})`);
    }

    const json = (await response.json()) as { data: Studio };
    return json.data;
}