import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Studio } from "@/types";

export function StudioCard({ studio }: { studio: Studio }) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
            <div className="relative aspect-4/3 overflow-hidden">
                <Image
                    src={studio.imageUrl}
                    alt={studio.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute left-3 top-3">{studio.category}</Badge>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                    <Star className="size-3.5 fill-primary text-primary" />
                    {studio.reviewCount > 0 ? studio.rating.toFixed(1) : "New"}
                </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="line-clamp-1 text-lg font-semibold">{studio.title}</h3>
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-4 shrink-0" />
                    <span className="line-clamp-1">{studio.location}</span>
                </p>
                <p className="text-xl font-bold">
                    ${studio.hourlyRate}
                    <span className="text-sm font-medium text-muted-foreground"> / hr</span>
                </p>
                <Link
                    href={`/studios/${studio._id}`}
                    className={cn(buttonVariants(), "mt-auto w-full")}
                >
                    View Details
                </Link>
            </div>
        </article>
    );
}