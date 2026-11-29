import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Check, MapPin } from "lucide-react";
import { BookingPanel } from "@/components/studio/booking-panel";
import { StarRating } from "@/components/studio/star-rating";
import { StudioGallery } from "@/components/studio/studio-gallery";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { fetchStudio } from "@/lib/api";
import { formatReviewDate, getInitials } from "@/lib/format";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params;
    const studio = await fetchStudio(id).catch(() => null);

    if (!studio) return { title: "Studio not found" };
    return { title: studio.title, description: studio.description.slice(0, 155) };
}

export default async function StudioDetailsPage({ params }: PageProps) {
    const { id } = await params;
    const studio = await fetchStudio(id);
    if (!studio) notFound();

    const images = [...new Set([studio.imageUrl, ...studio.gallery])];
    const reviews = studio.reviews ?? [];

    return (
        <section className="py-8 sm:py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Link
                    href="/studios"
                    className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-4" />
                    Back to all studios
                </Link>

                <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                    <div className="space-y-10">
                        <StudioGallery images={images} title={studio.title} />

                        <header>
                            <Badge>{studio.category}</Badge>
                            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{studio.title}</h1>
                            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                    <MapPin className="size-4" />
                                    {studio.location}
                                </span>
                                {studio.reviewCount > 0 && (
                                    <span className="flex items-center gap-2">
                                        <StarRating value={studio.rating} />
                                        <span className="text-sm">
                                            {studio.rating.toFixed(1)} ({studio.reviewCount}{" "}
                                            {studio.reviewCount === 1 ? "review" : "reviews"})
                                        </span>
                                    </span>
                                )}
                            </div>
                        </header>

                        <section aria-labelledby="about-heading">
                            <h2 id="about-heading" className="text-xl font-semibold">
                                About this space
                            </h2>
                            <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
                                {studio.description}
                            </p>
                        </section>

                        <section aria-labelledby="amenities-heading">
                            <h2 id="amenities-heading" className="text-xl font-semibold">
                                Amenities
                            </h2>
                            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {studio.amenities.map((amenity) => (
                                    <li key={amenity} className="flex items-center gap-3 text-sm">
                                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                                            <Check className="size-4" />
                                        </span>
                                        {amenity}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section aria-labelledby="host-heading">
                            <h2 id="host-heading" className="text-xl font-semibold">
                                Hosted by
                            </h2>
                            <div className="mt-4 flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                                <Avatar className="size-14">
                                    <AvatarImage src={studio.ownerPhoto} alt={studio.ownerName} />
                                    <AvatarFallback className="text-lg">{getInitials(studio.ownerName)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-lg font-semibold">{studio.ownerName}</p>
                                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                        <BadgeCheck className="size-4" />
                                        Verified StudioSpace host
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section aria-labelledby="reviews-heading">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <h2 id="reviews-heading" className="text-xl font-semibold">
                                    Reviews
                                </h2>
                                {reviews.length > 0 && (
                                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <StarRating value={studio.rating} />
                                        {studio.rating.toFixed(1)} from {reviews.length}{" "}
                                        {reviews.length === 1 ? "creator" : "creators"}
                                    </span>
                                )}
                            </div>

                            {reviews.length === 0 ? (
                                <p className="mt-4 rounded-xl border border-dashed border-border bg-card px-5 py-8 text-center text-muted-foreground">
                                    No reviews yet. Book this studio and be the first to share your experience.
                                </p>
                            ) : (
                                <ul className="mt-4 space-y-4">
                                    {reviews.map((review, index) => (
                                        <li
                                            key={`${review.reviewerName}-${index}`}
                                            className="rounded-xl border border-border bg-card p-5"
                                        >
                                            <div className="flex items-center gap-3">
                                                <Avatar className="size-10">
                                                    <AvatarFallback>{getInitials(review.reviewerName)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{review.reviewerName}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {formatReviewDate(review.createdAt)}
                                                    </p>
                                                </div>
                                                <StarRating value={review.rating} className="ml-auto" />
                                            </div>
                                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                                {review.comment}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    </div>

                    <aside>
                        <BookingPanel studio={studio} />
                    </aside>
                </div>
            </div>
        </section>
    );
}