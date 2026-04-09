"use client";

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';


interface TourImageProps {
    attachments: string[];
}

export default function TourImageSlider({ attachments }: TourImageProps) {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

    return (
        <div className="w-full">
            <Swiper
                style={{
                    '--swiper-navigation-color': '#fff',
                    '--swiper-pagination-color': '#fff',
                } as React.CSSProperties}
                spaceBetween={10}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                modules={[FreeMode, Navigation, Thumbs]}
                className="rounded-sm overflow-hidden mb-3 h-75 md:h-112.5"
            >
                {attachments?.map((src, index) => (
                    <SwiperSlide key={index}>
                        <img
                            src={src}
                            alt={`Tour view ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="thumbs-slider h-20 md:h-24"
            >
                {attachments.map((src, index) => (
                    <SwiperSlide key={index} className="cursor-pointer">
                        <div
                            className="w-full h-full rounded-sm overflow-hidden border-2 border-transparent [.swiper-slide-thumb-active_&]:border-blue-600 transition-all">
                            <img
                                src={src}
                                alt={`Thumbnail ${index + 1}`}
                                className="w-full h-full object-cover opacity-60 [.swiper-slide-thumb-active_&]:opacity-100"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <style jsx global>
                {`
                    .swiper-button-next, .swiper-button-prev {
                        background: rgba(255, 255, 255, 0.3);
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        backdrop-filter: blur(4px);
                    }
                    .swiper-button-next:after, .swiper-button-prev:after {
                        font-size: 18px;
                        font-weight: bold;
                        color: white;
                    } `}
            </style>
        </div>
    );
}