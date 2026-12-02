import { Aperture } from "lucide-react";

export function PageLoader({ label = "Loading..." }: { label?: string }) {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-muted-foreground"
        >
            <span className="relative flex size-14 items-center justify-center">
                <span className="absolute inset-0 rounded-full border-4 border-primary/20" />
                <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary" />
                <Aperture className="size-6 text-foreground" />
            </span>
            <p className="text-sm font-medium">{label}</p>
        </div>
    );
}