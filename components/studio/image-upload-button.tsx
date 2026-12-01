"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/upload";

interface ImageUploadButtonProps {
    label: string;
    onUploaded: (url: string) => void;
    disabled?: boolean;
}

export function ImageUploadButton({ label, onUploaded, disabled }: ImageUploadButtonProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);

    const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        setUploading(true);
        try {
            const url = await uploadImage(file);
            onUploaded(url);
            toast.success("Image uploaded.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Image upload failed.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <>
            <input
                ref={inputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                onChange={handleChange}
            />
            <Button
                type="button"
                variant="outline"
                disabled={disabled || uploading}
                onClick={() => inputRef.current?.click()}
            >
                {uploading ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
                {uploading ? "Uploading..." : label}
            </Button>
        </>
    );
}