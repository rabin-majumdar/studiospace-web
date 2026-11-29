"use client";

import { useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CATEGORIES } from "@/constants/categories";
import { hasActiveFilters, SORT_OPTIONS, type StudioQuery } from "@/lib/studio-filters";

const selectClassName =
    "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

export function StudioFilters({ query }: { query: StudioQuery }) {
    const router = useRouter();
    const pathname = usePathname();

    const [search, setSearch] = useState(query.search ?? "");
    const [minPrice, setMinPrice] = useState(query.minPrice ?? "");
    const [maxPrice, setMaxPrice] = useState(query.maxPrice ?? "");

    const apply = (overrides: { category?: string; sort?: string } = {}) => {
        if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
            toast.error("The minimum price cannot be higher than the maximum price.");
            return;
        }

        const category = overrides.category ?? query.category;
        const sort = overrides.sort ?? query.sort;
        const params = new URLSearchParams();
        if (category) params.set("category", category);
        if (sort && sort !== "newest") params.set("sort", sort);
        if (search.trim()) params.set("search", search.trim());
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);

        const text = params.toString();
        router.push(text ? `${pathname}?${text}` : pathname, { scroll: false });
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        apply();
    };

    const clearFilters = () => router.push(pathname, { scroll: false });

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-8 grid gap-4 rounded-xl border border-border bg-card p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
        >
            <div className="space-y-2 sm:col-span-2 lg:col-span-4">
                <Label htmlFor="studio-search">Search</Label>
                <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        id="studio-search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Studio name or area"
                        className="pl-9"
                    />
                </div>
            </div>

            <div className="space-y-2 lg:col-span-2">
                <Label htmlFor="studio-category">Category</Label>
                <select
                    id="studio-category"
                    className={selectClassName}
                    value={query.category ?? ""}
                    onChange={(event) => apply({ category: event.target.value })}
                >
                    <option value="">All categories</option>
                    {CATEGORIES.map(({ label, value }) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-2 lg:col-span-2">
                <Label htmlFor="studio-sort">Sort by</Label>
                <select
                    id="studio-sort"
                    className={selectClassName}
                    value={query.sort}
                    onChange={(event) => apply({ sort: event.target.value })}
                >
                    {SORT_OPTIONS.map(({ label, value }) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-2 lg:col-span-2">
                <Label htmlFor="studio-min-price">Price per hour ($)</Label>
                <div className="flex items-center gap-2">
                    <Input
                        id="studio-min-price"
                        type="number"
                        min={0}
                        inputMode="numeric"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(event) => setMinPrice(event.target.value)}
                    />
                    <Input
                        type="number"
                        min={0}
                        inputMode="numeric"
                        placeholder="Max"
                        aria-label="Maximum price per hour"
                        value={maxPrice}
                        onChange={(event) => setMaxPrice(event.target.value)}
                    />
                </div>
            </div>

            <div className="flex gap-2 sm:col-span-2 lg:col-span-2">
                <Button type="submit" className="flex-1">
                    <Search className="size-4" />
                    Search
                </Button>
                {hasActiveFilters(query) && (
                    <Button type="button" variant="outline" onClick={clearFilters} aria-label="Clear all filters">
                        <X className="size-4" />
                    </Button>
                )}
            </div>
        </form>
    );
}