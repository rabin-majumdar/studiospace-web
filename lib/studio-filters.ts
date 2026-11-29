import { CATEGORIES } from "@/constants/categories";

export const PAGE_SIZE = 9;

export const SORT_OPTIONS = [
    { value: "newest", label: "Newest first" },
    { value: "rating", label: "Top rated" },
    { value: "price_asc", label: "Price: low to high" },
    { value: "price_desc", label: "Price: high to low" },
] as const;

export interface StudioQuery {
    category?: string;
    search?: string;
    sort: string;
    minPrice?: string;
    maxPrice?: string;
    page: number;
}

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;

const toPrice = (value: string | undefined) => {
    if (value === undefined || value === "") return undefined;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? String(number) : undefined;
};

export function parseStudioQuery(raw: RawParams): StudioQuery {
    const category = first(raw.category);
    const sort = first(raw.sort);
    const page = Number(first(raw.page));

    return {
        category: CATEGORIES.some((item) => item.value === category) ? category : undefined,
        search: first(raw.search)?.trim() || undefined,
        sort: SORT_OPTIONS.some((option) => option.value === sort) && sort ? sort : "newest",
        minPrice: toPrice(first(raw.minPrice)),
        maxPrice: toPrice(first(raw.maxPrice)),
        page: Number.isInteger(page) && page > 0 ? page : 1,
    };
}

export function buildApiQuery(query: StudioQuery): string {
    const params = new URLSearchParams();
    if (query.category) params.set("category", query.category);
    if (query.search) params.set("search", query.search);
    if (query.minPrice) params.set("minPrice", query.minPrice);
    if (query.maxPrice) params.set("maxPrice", query.maxPrice);
    params.set("sort", query.sort);
    params.set("page", String(query.page));
    params.set("limit", String(PAGE_SIZE));
    return `?${params.toString()}`;
}

export function studiosHref(query: StudioQuery, page = query.page): string {
    const params = new URLSearchParams();
    if (query.category) params.set("category", query.category);
    if (query.search) params.set("search", query.search);
    if (query.minPrice) params.set("minPrice", query.minPrice);
    if (query.maxPrice) params.set("maxPrice", query.maxPrice);
    if (query.sort !== "newest") params.set("sort", query.sort);
    if (page > 1) params.set("page", String(page));
    const text = params.toString();
    return text ? `/studios?${text}` : "/studios";
}

export const hasActiveFilters = (query: StudioQuery) =>
    Boolean(query.category || query.search || query.minPrice || query.maxPrice);