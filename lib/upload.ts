export const MAX_UPLOAD_MB = 4;

export async function uploadImage(file: File): Promise<string> {
    if (!file.type.startsWith("image/")) {
        throw new Error("Please choose an image file.");
    }
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
        throw new Error(`Images must be smaller than ${MAX_UPLOAD_MB} MB.`);
    }

    const body = new FormData();
    body.append("file", file);

    const response = await fetch("/api/upload", { method: "POST", body });
    const json = (await response.json().catch(() => null)) as {
        url?: string;
        message?: string;
    } | null;

    if (!response.ok || !json?.url) {
        throw new Error(json?.message ?? "Image upload failed. Please try again.");
    }
    return json.url;
}