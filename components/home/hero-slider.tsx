"use client";

import Image from "next/image";
import Link from "next/link";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const pexels = (id: number) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1920`;

const SLIDES = [
    {
        image: pexels(134469),
        alt: "Photography studio with softboxes and a white backdrop",
        title: "Find the room where your next shoot comes to life",
        text: "Browse verified photo studios, cyc walls and daylight lofts, and book by the hour with the price shown upfront.",
    },
    {
        image: pexels(8799984),
        alt: "Film crew operating a professional camera on set",
        title: "Soundproof stages for stories worth telling",
        text: "From green screen stages to ready-built set houses, reserve the space your crew needs without the back and forth.",
    },
    {
        image: pexels(5650547),
        alt: "Recording studio with a mixing console and computer",
        title: "Record, mix and publish in a room built for sound",
        text: "Podcast lounges, vocal booths and live rooms from hosts who care about acoustics as much as you do.",
    },
];

export function HeroSlider() {
    return (
        <section aria-label="Featured studio spaces">
            <Swiper
                className="hero-swiper h-[70vh] max-h-180 min-h-120"
                modules={[Autoplay, EffectFade, Navigation, Pagination]}
                effect="fade"
                loop
                autoplay={{ delay: 5500, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                navigation
            >
                {SLIDES.map((slide, index) => (
                    <SwiperSlide key={slide.title}>
                        <div className="relative h-full w-full">
                            <Image
                                src={slide.image}
                                alt={slide.alt}
                                fill
                                priority={index === 0}
                                sizes="100vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/45 to-black/10" />

                            <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
                                <div className="max-w-2xl text-white">
                                    <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                        {slide.title}
                                    </h1>
                                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                                        {slide.text}
                                    </p>
                                    <div className="mt-8 flex flex-wrap gap-3">
                                        <Link href="/studios" className={buttonVariants({ size: "lg" })}>
                                            Explore Studios
                                        </Link>
                                        <Link
                                            href="/studios"
                                            className={cn(
                                                buttonVariants({ size: "lg", variant: "outline" }),
                                                "border-white/60 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                                            )}
                                        >
                                            Host Your Space
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}