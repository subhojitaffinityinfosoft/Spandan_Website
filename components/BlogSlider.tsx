"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { IconArrowRight, IconCalendar, IconNavigationFilled } from "@tabler/icons-react";
import Image from "next/image";
import moment from "moment";
import { useRef } from "react";
import Link from "next/link";
import { encryptParam } from "@/lib/routeCrypto";

export default function BlogSlider({ blogs = [] }: any) {
 const swiperRef = useRef<any>(null);
  return (
    <div className="relative max-w-7xl mx-auto px-4">

      {/* Navigation Buttons */}
      
         {/* 🔥 CUSTOM NAV BUTTONS (NO SWIPER CLASSES) */}
       {/* PREV */}
            <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10
            w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg"
            >
            {/* LINE */}
            <span className="absolute w-10 left-6 h-[1px] bg-background"></span>

            {/* TRIANGLE */}
            <span className="absolute w-0 h-0 right-4
                 border-t-[5px] border-t-transparent
                border-b-[5px] border-b-transparent
                border-r-[8px] border-r-background
                -translate-x-[6px]"
            />
            </button>

            {/* NEXT */}
            <button
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10
            w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg"
            >
            {/* LINE */}
            <span className="absolute w-10 right-6 h-[1px] bg-background"></span>

            {/* TRIANGLE */}
            <span className="absolute w-0 h-0 left-4
                border-t-[5px] border-t-transparent
                border-b-[5px] border-b-transparent
                border-l-[8px] border-l-background
                translate-x-[6px]"
            />
            </button>

       <Swiper
        modules={[Autoplay]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        spaceBetween={30}
        speed={800}
        loop={blogs.length > 3}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3.5 },
        }}
      >
        {blogs.map((item: any) => (
          <SwiperSlide key={item.id} className="pb-5">

            <div className="group bg-[#f8f9fb] rounded-3xl p-4  overflow-hidden transition-all
             duration-500 hover:-translate-y-2 hover:shadow-xl">

              {/* IMAGE */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-300">

                <Image
                  src={item.fileUrl ? item.fileUrl : "/images/blogNoImage.png"}
                  alt={item.title}
                  fill loading="eager"
                  sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* DATE */}
                <div className="absolute top-3 left-3 flex items-center gap-2 text-xs z-30">
                  <div className="flex justify-center items-center p-2 rounded-full bg-background/90">
                    <IconCalendar size={18} color="var(--primary)" />
                  </div>

                  <span className="p-2 rounded-full text-primary bg-background/90">
                    {moment(item.updated_at).format("DD MMM YYYY")}
                  </span>
                </div>

                {/* LEFT OVERLAY */}
                <div
                  className="
                  absolute top-0 left-0 w-1/2 h-full z-10
                  bg-[#031b4eb3]
                  -translate-y-full
                  group-hover:translate-y-0
                  transition-transform duration-700
                "
                ></div>

                {/* RIGHT OVERLAY */}
                <div
                  className="
                  absolute bottom-0 right-0 w-1/2 h-full z-10
                  bg-[#031b4eb3]
                  translate-y-full
                  group-hover:translate-y-0
                  transition-transform duration-700
                "
                ></div>

                {/* CENTER BUTTON */}
                <div
                  className="
                  absolute inset-0 flex items-center justify-center
                  opacity-0 scale-50
                  group-hover:opacity-100 group-hover:scale-100
                  transition-all duration-500 delay-200
                  z-20
                "
                >
                  <a
                    href={item.blog_link}
                    className="w-14 h-14 rounded-full bg-background flex items-center justify-center shadow-lg hover:scale-110 transition"
                  >
                  <IconNavigationFilled
                                color="var(--primary)"
                                size={20}
                                className="rotate-45 translate-x-[1px] -translate-y-[1px]"
                            />
                  </a>
                </div>

              </div>

              {/* CONTENT */}
              <div className="mt-5 space-y-4">

                <h3 className="text-[24px] font-semibold text-primary">
                  {item.title}
                </h3>

                {/* EXPLORE BUTTON */}
                 <Link 
                  href={`/blog/${encryptParam(item?.id)}`}
                 className="relative overflow-hidden flex items-center gap-3 border border-foreground/30 rounded-full px-6 py-3 text-sm group/btn">

                    {/* Top-left color */}
                    <span
                        className="
                        absolute top-0 left-0 w-full h-full
                        bg-primary
                        -translate-x-full -translate-y-full
                        group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>

                    {/* Bottom-right color */}
                    <span
                        className="
                        absolute bottom-0 right-0 w-full h-full
                        bg-primary
                        translate-x-full translate-y-full
                        group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>

                    {/* Button Content */}
                    <span className="relative z-10 flex items-center gap-2 group-hover/btn:text-background transition-colors duration-300">
                        Explore More
                        <IconArrowRight size={16} />
                    </span>

                    </Link>

              </div>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
