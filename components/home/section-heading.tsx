import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
    align?: "center" | "left";
    className?: string;
}

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = "center",
    className,
}: SectionHeadingProps) {
    return (
        <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
            <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                {eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            {description && (
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>
            )}
        </div>
    );
}