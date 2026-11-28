import { Suspense } from "react";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedStudios } from "@/components/home/featured-studios";
import { FeaturedStudiosSkeleton } from "@/components/home/featured-studios-skeleton";
import { HeroSlider } from "@/components/home/hero-slider";
import { HostGuarantee } from "@/components/home/host-guarantee";
import { HowBookingWorks } from "@/components/home/how-booking-works";

export default function HomePage() {
    return (
        <>
            <HeroSlider />
            <CategoriesSection />
            <Suspense fallback={<FeaturedStudiosSkeleton />}>
                <FeaturedStudios />
            </Suspense>
            <HowBookingWorks />
            <HostGuarantee />
        </>
    );
}