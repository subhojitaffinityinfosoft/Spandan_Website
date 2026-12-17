"use client";

import {  SwiperSlide } from "swiper/react";
import { AllDepartment } from "@/types/unitDetails";
import "swiper/css";
import "swiper/css/navigation";
import DepartmentCardSliderItem from "./DepartmentCardSliderItem";
import Carousel from "./Carousel";

type props = {
    data: AllDepartment[];
    unitId?:string | null;
    unitName?:string | null;
};

export default function DepartmentSlider({ data,unitId,unitName }: props) {
    return (
        <section className="bg-foreground/5 py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-center text-4xl md:text-5xl font-medium text-[#0b2a5b] mb-14">
                    Our Department
                </h2>

                <div className="relative">
                    <Carousel>
                        {data.map((item) => (
                            <SwiperSlide key={item.id} className="flex h-auto py-5">
                            <DepartmentCardSliderItem
                                item={item}
                                unitId={unitId}
                                unitName={unitName}
                            />
                            </SwiperSlide>
                        ))}
                        </Carousel>
                        {/* <Swiper
                            modules={[Navigation, Autoplay]}
                            slidesPerView={3.5}
                            slidesPerGroup={1}
                            spaceBetween={15}
                            effect={"fade"}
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
                            observer={true}
                            observeParents={true}
                            breakpoints={{
                                0: { slidesPerView: 1 },
                                480: { slidesPerView: 1.5 },
                                768: { slidesPerView: 2.5 },
                                1024: { slidesPerView: 3.5 },
                                1280: { slidesPerView: 3.5 },
                            }}
                        >
                            {data?.map((item) => (
                                <SwiperSlide key={item.id} className="flex h-auto py-5">
                                    <div className="group bg-background rounded-md px-[30px] pt-[30px] pb-[31px] w-full flex flex-col justify-between min-h-[370px] hover:shadow-xl transition duration-300">

                                        <div>
                                            <div className="relative w-20 h-20 rounded-full flex items-center justify-center overflow-hidden mb-6 bg-gray-100">

                                                <div className="absolute inset-0 bg-[#3b2a7a] translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>

                                                <Image
                                                    src={item.dep_image_Url}
                                                    alt={item.dep_name}
                                                    width={40}
                                                    height={40}
                                                    className="relative z-10 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                                                />
                                            </div>
                                            <Link href={unitId ? `/location/${unitName}/${unitId}/department/${item.dep_name}/${encryptParam(item.id)}` : `/department/${item.dep_name}/${encryptParam(item.id)}`} className="text-[24px] font-medium text-[#0b2a5b]  mt-[10px]">
                                                {item.dep_name}
                                            </Link>

                                            <p className="text-[#5a6b85] text-sm leading-relaxed mb-6 line-clamp-3 min-h-[72px] mt-[20px]">
                                                {item.short_desc}
                                            </p>
                                        </div>
                                        <Link
                                            href={unitId ? `/location/${unitName}/${unitId}/department/${item.dep_name}/${encryptParam(item.id)}` : `/department/${item.dep_name}/${encryptParam(item.id)}`}
                                            className="text-[#0b2a5b] font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                                            View More →
                                        </Link>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <button
                            ref={prevRef}
                            className="custom-prev cursor-pointer absolute md:-left-6 top-1/2 -left-4 -translate-y-1/2 z-20
                            w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg"
                        >
                            <span className="absolute w-10 left-6 h-[1px] bg-background"></span>

                            <span className="absolute w-0 h-0 right-4
                    border-t-[5px] border-t-transparent
                    border-b-[5px] border-b-transparent
                    border-r-[8px] border-r-background
                    -translate-x-[6px]"
                            />
                        </button>

                        <button
                            ref={nextRef}
                            className="custom-next cursor-pointer absolute md:-right-6 -right-4 top-1/2 -translate-y-1/2 z-20
                w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg"
                        >
                            <span className="absolute w-10 right-6 h-[1px] bg-background"></span>

                            <span className="absolute w-0 h-0 left-4
                    border-t-[5px] border-t-transparent
                    border-b-[5px] border-b-transparent
                    border-l-[8px] border-l-background
                    translate-x-[6px]"
                            />
                        </button> */}
                </div>
            </div>
        </section>
    );
}