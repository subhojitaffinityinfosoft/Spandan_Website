'use client'

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import Image from "next/image"
import { useUnitTypeStore } from "@/store/useUnitTypeStore"



export default function SwiperClient() {
   const md_unit_type = useUnitTypeStore(state => state.unit_type)
  return (
    <Swiper
      modules={[Navigation]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000 }}
      loop
      className="w-full"
       breakpoints={{
        320: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
    >
      {md_unit_type?.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="relative h-[500px] w-full">

            <Image
              src={slide.fileUrl}
              alt={slide.type}
              className="w-full h-full object-cover"
              width={100}
              height={100}
            />

            <div className="absolute inset-0 flex items-center justify-center text-background text-4xl font-bold">
              {slide.type}
            </div>

          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}