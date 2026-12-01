"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { AmenitiesField } from "@/components/studio/amenities-field";
import { ImageUploadButton } from "@/components/studio/image-upload-button";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES } from "@/constants/categories";
import { useAuthUser } from "@/hooks/use-auth-user";
import { ApiRequestError, apiRequest } from "@/lib/api-client";
import { isValidUrl } from "@/lib/validation";
import type { Studio } from "@/types";

const MAX_GALLERY = 4;

type Errors = Record<string, string>;

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <section className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm">
            <div>
                <h2 className="text-lg font-semibold">{title}</h2>
                {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
            </div>
            {children}
        </section>
    );
}

function Field({
    id,
    label,
    error,
    hint,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    hint?: string;
    children: ReactNode;
}) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>
            {children}
            {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
}

interface StudioFormProps {
    mode: "create" | "edit";
    studio?: Studio;
}

export function StudioForm({ mode, studio }: StudioFormProps) {
    const router = useRouter();
    const { user, isPending } = useAuthUser();

    const [title, setTitle] = useState(studio?.title ?? "");
    const [category, setCategory] = useState(studio?.category ?? "");
    const [hourlyRate, setHourlyRate] = useState(studio ? String(studio.hourlyRate) : "");
    const [securityDeposit, setSecurityDeposit] = useState(studio ? String(studio.securityDeposit) : "");
    const [maxCapacity, setMaxCapacity] = useState(studio ? String(studio.maxCapacity) : "");
    const [location, setLocation] = useState(studio?.location ?? "");
    const [imageUrl, setImageUrl] = useState(studio?.imageUrl ?? "");
    const [gallery, setGallery] = useState<string[]>(studio?.gallery ?? []);
    const [galleryLink, setGalleryLink] = useState("");
    const [amenities, setAmenities] = useState<string[]>(studio?.amenities ?? []);
    const [description, setDescription] = useState(studio?.description ?? "");

    const [errors, setErrors] = useState<Errors>({});
    const [formError, setFormError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    if (isPending) {
        return (
            <div className="space-y-6" aria-busy="true" aria-label="Loading the form">
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-64 w-full rounded-xl" />
            </div>
        );
    }

    if (mode === "edit" && studio && user && user.email !== studio.ownerEmail) {
        return (
            <div className="rounded-xl border border-dashed border-border bg-card px-6 py-14 text-center">
                <h2 className="text-xl font-semibold">You can only edit your own listings</h2>
                <p className="mx-auto mt-2 max-w-md text-muted-foreground">
                    This studio belongs to another host. You can find your listings on the My Listings page.
                </p>
                <Link href="/my-listings" className={buttonVariants({ className: "mt-6" })}>
                    Go to My Listings
                </Link>
            </div>
        );
    }

    const addGalleryLink = () => {
        const link = galleryLink.trim();
        if (!link) return;
        if (!link.startsWith("https://") || !isValidUrl(link)) {
            toast.error("Use a secure image link that starts with https://");
            return;
        }
        if (gallery.length >= MAX_GALLERY) {
            toast.error(`You can add up to ${MAX_GALLERY} gallery photos.`);
            return;
        }
        setGallery((current) => [...current, link]);
        setGalleryLink("");
    };

    const validate = (): Errors => {
        const next: Errors = {};
        const rate = Number(hourlyRate);
        const deposit = Number(securityDeposit);
        const capacity = Number(maxCapacity);

        if (title.trim().length < 3) next.title = "The title must be at least 3 characters.";
        else if (title.trim().length > 100) next.title = "The title can be at most 100 characters.";
        if (!category) next.category = "Choose a category.";
        if (hourlyRate === "" || !(rate > 0)) next.hourlyRate = "Enter an hourly rate greater than 0.";
        if (securityDeposit === "" || !(deposit >= 0)) next.securityDeposit = "Enter a deposit of 0 or more.";
        if (!Number.isInteger(capacity) || capacity < 1) {
            next.maxCapacity = "Capacity must be a whole number of at least 1.";
        }
        if (location.trim().length < 3) next.location = "Enter the studio address or area.";
        if (!imageUrl.trim().startsWith("https://") || !isValidUrl(imageUrl.trim())) {
            next.imageUrl = "Upload a photo or paste a secure image link starting with https://";
        }
        if (amenities.length === 0) next.amenities = "Add at least one amenity.";
        if (description.trim().length < 20) {
            next.description = "Describe the studio in at least 20 characters.";
        }
        return next;
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setFormError("");

        const nextErrors = validate();
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) {
            setFormError("Please fix the highlighted fields and try again.");
            return;
        }

        const payload = {
            title: title.trim(),
            category,
            hourlyRate: Number(hourlyRate),
            securityDeposit: Number(securityDeposit),
            maxCapacity: Number(maxCapacity),
            location: location.trim(),
            imageUrl: imageUrl.trim(),
            gallery,
            amenities,
            description: description.trim(),
        };

        setSubmitting(true);
        try {
            if (mode === "edit" && studio) {
                await apiRequest(`/api/studios/${studio._id}`, { method: "PATCH", body: payload });
            } else {
                await apiRequest("/api/studios", { method: "POST", body: payload });
            }

            toast.success(
                mode === "edit" ? "Studio updated successfully!" : "Studio listed successfully!"
            );
            router.push("/my-listings");
            router.refresh();
        } catch (caught) {
            if (caught instanceof ApiRequestError) {
                if (caught.status === 401) {
                    toast.error("Your session has expired. Please log in again.");
                    router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
                    return;
                }
                if (caught.fieldErrors.length > 0) {
                    setErrors(Object.fromEntries(caught.fieldErrors.map((item) => [item.field, item.message])));
                }
                setFormError(caught.message);
                toast.error(caught.message);
            } else {
                const message = "Could not save the studio. Check your connection and try again.";
                setFormError(message);
                toast.error(message);
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {formError && (
                <div
                    role="alert"
                    className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    {formError}
                </div>
            )}

            <Section title="Basic details" description="Tell creators what kind of space this is.">
                <Field id="title" label="Studio title" error={errors.title}>
                    <Input
                        id="title"
                        value={title}
                        maxLength={100}
                        placeholder="Golden Hour Cyc Wall Studio"
                        onChange={(event) => setTitle(event.target.value)}
                        aria-invalid={Boolean(errors.title)}
                    />
                </Field>
                <Field id="category" label="Category" error={errors.category}>
                    <NativeSelect
                        id="category"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        aria-invalid={Boolean(errors.category)}
                    >
                        <option value="">Select a category</option>
                        {CATEGORIES.map(({ label, value }) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </NativeSelect>
                </Field>
            </Section>

            <Section title="Pricing and capacity">
                <div className="grid gap-5 sm:grid-cols-3">
                    <Field id="hourlyRate" label="Hourly rate ($)" error={errors.hourlyRate}>
                        <Input
                            id="hourlyRate"
                            type="number"
                            min={0}
                            step="0.01"
                            value={hourlyRate}
                            placeholder="45"
                            onChange={(event) => setHourlyRate(event.target.value)}
                            aria-invalid={Boolean(errors.hourlyRate)}
                        />
                    </Field>
                    <Field id="securityDeposit" label="Security deposit ($)" error={errors.securityDeposit}>
                        <Input
                            id="securityDeposit"
                            type="number"
                            min={0}
                            step="0.01"
                            value={securityDeposit}
                            placeholder="100"
                            onChange={(event) => setSecurityDeposit(event.target.value)}
                            aria-invalid={Boolean(errors.securityDeposit)}
                        />
                    </Field>
                    <Field id="maxCapacity" label="Max capacity (guests)" error={errors.maxCapacity}>
                        <Input
                            id="maxCapacity"
                            type="number"
                            min={1}
                            step={1}
                            value={maxCapacity}
                            placeholder="8"
                            onChange={(event) => setMaxCapacity(event.target.value)}
                            aria-invalid={Boolean(errors.maxCapacity)}
                        />
                    </Field>
                </div>
            </Section>

            <Section title="Location">
                <Field id="location" label="Address or area" error={errors.location}>
                    <Input
                        id="location"
                        value={location}
                        placeholder="Gulshan 2, Dhaka"
                        onChange={(event) => setLocation(event.target.value)}
                        aria-invalid={Boolean(errors.location)}
                    />
                </Field>
            </Section>

            <Section
                title="Photos"
                description="Upload a main photo or paste an image link. Images up to 4 MB are accepted."
            >
                <Field id="imageUrl" label="Main image" error={errors.imageUrl}>
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <Input
                            id="imageUrl"
                            value={imageUrl}
                            placeholder="https://..."
                            onChange={(event) => setImageUrl(event.target.value)}
                            aria-invalid={Boolean(errors.imageUrl)}
                        />
                        <ImageUploadButton label="Upload photo" onUploaded={setImageUrl} />
                    </div>
                </Field>

                {isValidUrl(imageUrl.trim()) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={imageUrl.trim()}
                        alt="Main studio preview"
                        className="aspect-video w-full max-w-md rounded-lg border border-border object-cover"
                    />
                )}

                <div className="space-y-3">
                    <Label htmlFor="galleryLink">Gallery photos (optional, up to {MAX_GALLERY})</Label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <Input
                            id="galleryLink"
                            value={galleryLink}
                            placeholder="Paste an image link, then press Add"
                            onChange={(event) => setGalleryLink(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    addGalleryLink();
                                }
                            }}
                        />
                        <Button type="button" variant="outline" onClick={addGalleryLink}>
                            Add
                        </Button>
                        <ImageUploadButton
                            label="Upload"
                            disabled={gallery.length >= MAX_GALLERY}
                            onUploaded={(url) => setGallery((current) => [...current, url].slice(0, MAX_GALLERY))}
                        />
                    </div>

                    {gallery.length > 0 && (
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {gallery.map((url, index) => (
                                <li key={`${url}-${index}`} className="relative">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={url}
                                        alt={`Gallery photo ${index + 1}`}
                                        className="aspect-4/3 w-full rounded-lg border border-border object-cover"
                                    />
                                    <button
                                        type="button"
                                        aria-label={`Remove gallery photo ${index + 1}`}
                                        onClick={() => setGallery((current) => current.filter((_, i) => i !== index))}
                                        className="absolute right-1.5 top-1.5 rounded-full bg-background/90 p-1 shadow hover:bg-background"
                                    >
                                        <X className="size-4" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </Section>

            <Section title="Amenities" description="Pick what your studio offers or add your own.">
                <AmenitiesField value={amenities} onChange={setAmenities} />
                {errors.amenities && <p className="text-sm text-destructive">{errors.amenities}</p>}
            </Section>

            <Section title="Overview">
                <Field id="description" label="Detailed overview" error={errors.description}>
                    <Textarea
                        id="description"
                        rows={6}
                        value={description}
                        placeholder="Describe the space, the gear, the lighting and who it works best for."
                        onChange={(event) => setDescription(event.target.value)}
                        aria-invalid={Boolean(errors.description)}
                    />
                </Field>
            </Section>

            <Section title="Host" description="Taken from your account, so it cannot be changed here.">
                <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="ownerName" label="Name">
                        <Input id="ownerName" value={user?.name ?? ""} readOnly disabled />
                    </Field>
                    <Field id="ownerEmail" label="Email">
                        <Input id="ownerEmail" value={user?.email ?? ""} readOnly disabled />
                    </Field>
                </div>
            </Section>

            <div className="flex justify-end gap-3">
                <Link href="/my-listings" className={buttonVariants({ variant: "outline" })}>
                    Cancel
                </Link>
                <Button type="submit" size="lg" disabled={submitting}>
                    {submitting && <Loader2 className="size-4 animate-spin" />}
                    {mode === "edit" ? "Save Changes" : "List Studio"}
                </Button>
            </div>
        </form>
    );
}