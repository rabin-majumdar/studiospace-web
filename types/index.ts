export interface AuthUser {
    name: string;
    email: string;
    image?: string | null;
}

export interface StudioReview {
    reviewerName: string;
    rating: number;
    comment: string;
    createdAt: string;
}

export interface Studio {
    _id: string;
    title: string;
    category: string;
    hourlyRate: number;
    securityDeposit: number;
    maxCapacity: number;
    location: string;
    imageUrl: string;
    gallery: string[];
    amenities: string[];
    description: string;
    ownerEmail: string;
    ownerName: string;
    ownerPhoto?: string;
    rating: number;
    reviewCount: number;
    reviews?: StudioReview[];
    createdAt: string;
    updatedAt: string;
}

export interface StudiosResponse {
    success: boolean;
    data: Studio[];
    meta: { total: number; page: number; limit: number; totalPages: number };
}

export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export interface Booking {
    _id: string;
    studioId: string;
    studioTitle: string;
    studioImage: string;
    studioLocation: string;
    hostEmail: string;
    bookerEmail: string;
    bookerName: string;
    date: string;
    startTime: string;
    endTime: string;
    hours: number;
    hourlyRate: number;
    totalPrice: number;
    securityDeposit: number;
    guests: number;
    note?: string;
    status: BookingStatus;
    createdAt: string;
    updatedAt: string;
}