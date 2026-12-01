import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(request: Request) {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) {
        return NextResponse.json({ message: "Please log in to upload images." }, { status: 401 });
    }

    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) {
        return NextResponse.json(
            { message: "Image uploads are not configured on the server." },
            { status: 500 }
        );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
        return NextResponse.json({ message: "No image was provided." }, { status: 400 });
    }
    if (!file.type.startsWith("image/")) {
        return NextResponse.json({ message: "Please choose an image file." }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
        return NextResponse.json({ message: "Images must be smaller than 4 MB." }, { status: 413 });
    }

    const upstream = new FormData();
    upstream.append("image", file, file.name);

    try {
        const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
            method: "POST",
            body: upstream,
        });
        const json = (await response.json()) as { data?: { url?: string } };

        if (!response.ok || !json.data?.url) {
            return NextResponse.json(
                { message: "The image host rejected the upload. Please try another image." },
                { status: 502 }
            );
        }

        return NextResponse.json({ url: json.data.url });
    } catch {
        return NextResponse.json(
            { message: "Could not reach the image host. Please try again." },
            { status: 502 }
        );
    }
}