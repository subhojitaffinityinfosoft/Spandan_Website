"use client";

import { SwiperSlide } from "swiper/react";
import Carousel from "./Carousel";
import EquipmentCardSliderItem from "./EquipmentCardSliderItem";

type Equipment = {
  id: number;
  name: string;
  title: string | null;
  desc: string | null;
  file_path: string;
};

type Props = {
  data: Equipment[];
  unitId?: string;
  unitName?: string;
};

export default function EquipmentSlider({ data, unitId, unitName }: Props) {
  if (!data || data.length === 0) return null;

  return (
    <section className="bg-foreground/5 py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-5xl font-medium text-[#0b2a5b] mb-14">
          Our Equipment
        </h2>

        <div className="relative">
          <Carousel>
            {data.map((item) => (
              <SwiperSlide key={item.id} className="flex h-auto py-5 px-2">
                <EquipmentCardSliderItem
                  item={item}
                  unitId={unitId}
                  unitName={unitName}
                />
              </SwiperSlide>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}