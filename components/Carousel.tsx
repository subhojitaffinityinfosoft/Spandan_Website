"use client";

import { Navigation, Autoplay } from "swiper/modules";
import { Swiper } from "swiper/react";
import { useRef } from "react";

import "swiper/css";
import "swiper/css/navigation";

interface CarouselProps {
  children: React.ReactNode;
  slidesPerView?: number;
  spaceBetween?: number;
  autoplay?: boolean;
  className?: string;
}

export default function Carousel({
  children,
  slidesPerView = 3.5,
  spaceBetween = 15,
  autoplay = true,
  className,
}: CarouselProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <div className={`relative ${className}`}>
      <Swiper
        modules={[Navigation, Autoplay]}
        slidesPerView={slidesPerView}
        slidesPerGroup={1}
        spaceBetween={spaceBetween}
        observer
        observeParents
        watchOverflow={false}
        autoplay={
          autoplay
            ? {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        navigation={{
          prevEl: ".carousel-prev",
          nextEl: ".carousel-next",
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          480: {
            slidesPerView: 1.5,
          },
          768: {
            slidesPerView: 2.5,
          },
          1024: {
            slidesPerView,
          },
        }}
      >
        {children}
      </Swiper>

      <button
        ref={prevRef}
        className="carousel-prev absolute top-1/2 -left-4 md:-left-6 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-primary shadow-lg flex items-center justify-center cursor-pointer"
      >
        <span className="absolute w-10 left-6 h-px bg-background" />

        <span className="absolute right-4 -translate-x-[6px] w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[8px] border-r-background" />
      </button>

      <button
        ref={nextRef}
        className="carousel-next absolute top-1/2 -right-4 md:-right-6 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-primary shadow-lg flex items-center justify-center cursor-pointer"
      >
        <span className="absolute w-10 right-6 h-px bg-background" />

        <span className="absolute left-4 translate-x-[6px] w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-background" />
      </button>
    </div>
  );
}