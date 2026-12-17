"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import {
    IconAddressBook,
    IconBrandFacebook,
    IconBrandTwitter,
    IconPhone,
    IconPlus,
} from "@tabler/icons-react";
import { UnitWiseDoctor } from "@/types/unitWiseDoctor";
import { useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";

type Props = {
    data: UnitWiseDoctor[];
};

export default function DoctorSlider({ data }: Props) {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    
    if (!data || data.length === 0) return null;

    return (
        <section className="py-16 sm:py-20 md:pt-24 md:pb-12 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">

                {/* TITLE */}
                <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-medium text-[#0b2a5b] mb-10 md:mb-14">
                    Our Team Of Experts
                </h2>
                
                <div className="relative">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        slidesPerView={3.5}
                        slidesPerGroup={1}
                        spaceBetween={12}
                        /* ❌ REMOVED: effect={"fade"} */
                        watchOverflow={false}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        navigation={{
                            prevEl: ".custom-prev",
                            nextEl: ".custom-next",
                        }}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            480: { slidesPerView: 1.5 },
                            768: { slidesPerView: 2.5 },
                            1024: { slidesPerView: 3.5 },
                            1280: { slidesPerView: 3.5 },
                        }}
                    >
                        {data.map((doc) => (
                            <SwiperSlide key={doc.id} className="flex justify-center py-8">

                                {/* CARD */}
                                <div className="relative text-center group w-full max-w-[320px]">

                                    {/* IMAGE BOX */}
                                    <div className="relative mx-auto">

                                        {/* IMAGE */}
                                        <div
                                            className="relative mx-auto 
                    w-[220px] h-[220px] 
                    sm:w-[260px] sm:h-[260px] 
                    md:w-[280px] md:h-[280px] 
                    rounded-full border-[5px] 
                    border-background group-hover:border-[#031b4e9f]
                    overflow-hidden transition-colors duration-500"
                                        >
                                            <Image
                                                src={doc.image_Url || "/images/dummy-doctor.jpg"}
                                                alt={doc.name || "Doctor"}
                                                fill
                                                sizes="(max-width: 640px) 220px,
                                                        (max-width: 768px) 260px,
                                                        280px"
                                                className="object-cover rounded-full"
                                            />
                                        </div>

                                        {/* PLUS + SOCIAL */}
                                        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-30px] z-10 flex flex-col items-center group/plus">

                                            {/* PLUS BUTTON */}
                                            <div className="w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] bg-background rounded-full flex items-center justify-center shadow-md transition-all duration-300 ">
                                                <IconPlus
                                                    size={20}
                                                    className="text-[#3b2a7a] transition-all duration-300 group-hover/plus:rotate-45 "
                                                />
                                            </div>

                                            {/* SOCIAL PANEL */}
                                            <div
                                                className="origin-bottom absolute bottom-[65px] left-1/2 -translate-x-1/2 
                            bg-background rounded-[18px] flex flex-col items-center gap-[15px] px-[10px] py-[20px] shadow-md
                            scale-y-0 opacity-0 translate-y-4
                            group-hover/plus:scale-y-100 group-hover/plus:opacity-100 group-hover/plus:translate-y-0
                            transition-all duration-300"
                                            >
                                                <IconBrandFacebook size={16} className="cursor-pointer text-primary" />
                                                <IconBrandTwitter size={16} className="cursor-pointer text-primary" />
                                                <IconAddressBook size={16} className="cursor-pointer text-primary" />
                                                <IconPhone size={16} className="cursor-pointer text-primary" />
                                            </div>

                                        </div>
                                    </div>

                                    {/* CONTENT */}
                                    <div
                                        className="
                  relative 
                  mt-[-180px] sm:mt-[-200px] md:mt-[-222px] 
                  px-[20px] sm:px-[30px] 
                  pt-[220px] sm:pt-[240px] md:pt-[275px] 
                  pb-[30px]"
                                    >

                                        {/* BACKGROUND SHAPE */}
                                        <div
                                            className="absolute left-1/2 -translate-x-1/2 top-0 
                    w-full max-w-[300px] h-full 
                    bg-[#f3f4f6] group-hover:bg-[#031b4e9f]
                    rounded-[20px] -z-10
                    transition-colors duration-500
                    [clip-path:polygon(0%_0%,100%_35%,100%_100%,0%_100%)]"
                                        />

                                        {/* NAME */}
                                        <h3 className="text-[20px] sm:text-[22px] md:text-[24px] font-medium 
                    leading-[30px] md:leading-[34px] mb-[8px] 
                    text-[#0b2a5b] group-hover:text-white transition-colors line-clamp-1">
                                            {doc.name}
                                        </h3>

                                        {/* SPECIALITY */}
                                        <p className="text-[#6b7a99] text-sm group-hover:text-white/80 transition-colors line-clamp-1">
                                            {doc.speciality_name}
                                        </p>

                                    </div>

                                </div>

                            </SwiperSlide>
                        ))}
                    </Swiper>
                    
                    {/* PREV */}
                    <button
                        ref={prevRef}
                        className="custom-prev cursor-pointer absolute md:-left-6 -left-4 top-1/2 -translate-y-1/2 z-20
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
                        ref={nextRef}
                        className="custom-next cursor-pointer absolute md:-right-6 -right-4 top-1/2 -translate-y-1/2 z-20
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
                </div>

            </div>
        </section>
    );
}