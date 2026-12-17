"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { UnitWisePatient } from "@/types/patient";
import HtmlRenderer from "./HtmlRenderer";
import { IconQuoteOpen } from "@tabler/icons-react";


export default function TestimonialSlider({
  data,
}: {
  data: UnitWisePatient[];
}) {
  if (!data || data.length === 0) return null;

  return (
    <section className="py-16 px-6 md:px-0 bg-gray-100">
      <h3 className="text-4xl font-medium text-center text-primary mb-10">
        patient Feedbacks
      </h3>

      <div className="max-w-6xl mx-auto">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true, el: ".custom-pagination" }}
          autoplay={{ delay: 3000 }}
          loop={data.length > 1}
          watchOverflow={false}   // 🔥 important
            allowTouchMove={true}
        >
          {data.map((item) => (
            <SwiperSlide key={item.id}>
              <Card item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="custom-pagination mt-6 flex justify-center gap-2"></div>
      </div>
    </section>
  );
}

function Card({ item }: { item: UnitWisePatient }) {
  return (
    <div className="bg-background rounded-2xl 
    py-[30px] px-[50px]   
    flex flex-col md:flex-row items-center gap-10 shadow-sm">

      {/* LEFT IMAGE */}
      <div className="w-full max-w-[350px] block relative">
        <Image
          src={item.file_path}
          alt={item.name}
          height={350}
          width={350}
          className="rounded-full"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex-1 text-center md:text-left">

        {/* Quote */}
        <div className="text-7xl text-gray-400 mb-4">
            <IconQuoteOpen size={72}/>
        </div>
       

        {/* Description (HTML from API) */}
        {/* <div
          className="text-lg text-gray-600 mb-6"
          dangerouslySetInnerHTML={{ __html: item.desc }}
        /> */}
        <div className="my-10">
            <HtmlRenderer
                htmlContent={item.desc}
            />
        </div>
        {/* Name */}
        <h3 className="text-xl font-semibold text-primary">
          {item.name}
        </h3>

        {/* Hospital */}
        <p className="text-gray-500 text-sm my-4">
          {item.unit_name}
        </p>

        {/* Static Stars (you can make dynamic later) */}
        <div className="flex justify-center md:justify-end gap-1 text-tertiary text-4xl">
          {"★★★★★"}
        </div>
      </div>
    </div>
  );
}