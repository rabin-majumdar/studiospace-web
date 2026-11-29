import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({ value, className }: { value: number; className?: string }) {
    const filled = Math.round(value);

    return (
        <span
            role="img"
            aria-label={`${value.toFixed(1)} out of 5 stars`}
            className={cn("inline-flex items-center gap-0.5", className)}
        >
            {Array.from({ length: 5 }).map((_, index) => (
                <Star
                    key={index}
                    className={cn(
                        "size-4",
                        index < filled ? "fill-primary text-primary" : "text-muted-foreground/40"
                    )}
                />
            ))}
        </span>
    );
}