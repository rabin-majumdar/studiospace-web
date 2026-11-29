"use client";

import Image from "next/image";
import { Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function StudioGallery({ images, title }: { images: string[]; title: string }) {
    const hasMany = images.length > 1;

    return (
        <Swiper
            className="gallery-swiper aspect-16/10 w-full overflow-hidden rounded-2xl"
            modules={[Navigation, Pagination, Keyboard]}
            navigation={hasMany}
            pagination={hasMany ? { clickable: true } : false}
            keyboard
            loop={hasMany}
        >
            {images.map((src, index) => (
                <SwiperSlide key={`${src}-${index}`}>
                    <div className="relative h-full w-full">
                        <Image
                            src={src}
                            alt={`${title}, photo ${index + 1} of ${images.length}`}
                            fill
                            priority={index === 0}
                            sizes="(min-width: 1024px) 66vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}