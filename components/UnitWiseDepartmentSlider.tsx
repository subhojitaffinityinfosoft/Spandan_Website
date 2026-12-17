"use client";

import {  SwiperSlide } from "swiper/react";
import { AllDepartment } from "@/types/unitDetails";
import DepartmentCardSliderItem from "./DepartmentCardSliderItem";
import Carousel from "./Carousel";
import { useUnitTypeStore } from "@/store/useUnitTypeStore";

type props = {
    unitId?:string | null;
    unitName?:string | null;
};

export default function DepartmentSliderUnitWise({ unitId,unitName }: props) {
    const {unit_wise_department} = useUnitTypeStore();
    return (
        unit_wise_department?.length > 0 && <section className="bg-foreground/5 py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-center text-4xl md:text-5xl font-medium text-[#0b2a5b] mb-14">
                    Our Department
                </h2>

                <div className="relative">
                    <Carousel>
                        {unit_wise_department.map((item:AllDepartment) => (
                            <SwiperSlide key={item.id} className="flex h-auto py-5">
                            <DepartmentCardSliderItem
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