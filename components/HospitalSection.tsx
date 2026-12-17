"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import Image from "next/image";
import { useState, useMemo } from "react";
import {
  IconMapPin,
  IconPhone,
  IconArrowRight,
} from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Navigation } from "swiper/modules";
import { encryptParam } from "@/lib/routeCrypto";
import { useStateFilterStore } from "@/store/useStateFilterStore";
type Unit = {
  id: number;
  unit_name: string;
  address: string;
  contact_no: string;
  state_name: string;
  fileUrl: string;
};

type HospitalSectionProps = {
  data: Record<string, Unit[]>;
};

export default function HospitalSection({
  data,
}: HospitalSectionProps | null) {
  /**
   * ✅ Add "All" dynamically
   */
  // console.log(data)
  const pathname = usePathname();
  const firstSegment = pathname.split('/')[1];
  console.log(firstSegment)
  let targetRoute = "spandan-hospital"; // Default

  if (firstSegment === "diagnostic") {
    targetRoute = "spandan-diagnostic";
  } else if (firstSegment === "ppp") {
    targetRoute = "spandan-ppp";

  } 

  const activeStateName = useStateFilterStore((s) => s.activeStateName);

const units: Unit[] = useMemo(() => {
  const allUnits = Object.values(data || {}).flat();

  if (activeStateName === "All") return allUnits;

  return data?.[activeStateName] || [];
}, [data, activeStateName]);

  // const modifiedData: any = useMemo(() => {
  //   return {
  //     All: Object.values(data || {}).flat(),
  //     ...data,
  //   };
  // }, [data]);

  // /**
  //  * ✅ State list
  //  */
  // const states = Object.keys(modifiedData || {});

  // /**
  //  * ✅ Active tab
  //  */
  // const [activeState, setActiveState] = useState(
  //   states[0] || "All"
  // );

  // /**
  //  * ✅ Filtered units
  //  */
  // const units: Unit[] = useMemo(() => {
  //   return modifiedData?.[activeState] || [];
  // }, [activeState, modifiedData]);

  return (
    <section className="py-16 bg-[#ffffff]">
      <div className="max-w-6xl mx-auto px-4">

        {/* =========================
            STATE BUTTON SLIDER
        ========================== */}
        {/* <div className="flex justify-center mb-10">
          <Swiper
            modules={[Navigation]}
            slidesPerView={8}
            slidesPerGroup={1}
            spaceBetween={10}
            watchOverflow={false}
            centeredSlides={false}
            className="!w-full"
            breakpoints={{
              0: { slidesPerView: 2.5 },
              480: { slidesPerView: 3.5 },
              768: { slidesPerView: 4.5 },
              1024: { slidesPerView: 6.5 },
              1280: { slidesPerView: 8.5 },
            }}
          >
            {states.map((state) => (
              <SwiperSlide key={state} className="!w-auto">
                <button
                  onClick={() => setActiveState(state)}
                  className={`px-5 py-2 rounded-full text-sm transition-all duration-300 whitespace-nowrap ${activeState === state
                      ? "bg-[#2d2a6e] text-white scale-105"
                      : "bg-white text-gray-600 border hover:bg-gray-100"
                    }`}
                >
                  {state}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div> */}

        {/* =========================
            HOSPITAL GRID
        ========================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {units.map((item) => {
            const encrypt_id = encryptParam(
              item.id?.toString()
            );

            return (
              // <div
              //   key={item.id}
              //   className="
              //     group
              //     bg-white
              //     rounded-xl
              //     overflow-hidden
              //     transition-all
              //     duration-500
              //     ease-[cubic-bezier(0.22,1,0.36,1)]
              //     hover:-translate-y-2
              //     hover:shadow-xl
              //   "
              // >
                <Link
                  key={item.id}
                  href={`/${targetRoute}/${item.unit_name
                    ?.replace("-", "")
                    .trim()
                    .replace(/\s+/g, "-")
                    .toLowerCase()}/${encrypt_id}`}
                  className="block group bg-white rounded-xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-xl"
                >

                {/* =========================
                    IMAGE SECTION
                ========================== */}
                <div className="relative h-[220px] overflow-hidden">

                  {/* IMAGE */}
                  <Image
                    src={
                      item.fileUrl ||
                      "/images/blogNoImage.png"
                    }
                    alt={item.unit_name}
                    fill
                    loading="lazy"
                    sizes="
                      (max-width: 768px) 100vw,
                      (max-width: 1024px) 50vw,
                      33vw
                    "
                    placeholder="blur"
                    blurDataURL="/images/placeholder.png"
                    className="
                      object-cover
                      scale-110
                      transition-transform
                      duration-700
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      group-hover:scale-100
                    "
                  />

                  {/* OVERLAY */}
                  <div
                    className="
                      absolute inset-0
                      transition-all duration-700
                      group-hover:bg-[#1e3a6d75]/90
                    "
                  />

                  {/* LOCATION BADGE */}
                  <div
                    className="
                      absolute top-4 left-4
                      flex items-center gap-1
                      text-xs
                      px-3 py-1
                      rounded-full
                      transition-all duration-500
                      bg-black/50 text-white
                      group-hover:bg-white
                      group-hover:text-primary
                      group-hover:shadow-md
                    "
                  >
                    <IconMapPin size={14} />
                    {item.state_name}
                  </div>
                </div>

                {/* =========================
                    CONTENT
                ========================== */}
                <div className="p-5 bg-[#f2f4f7] transition-all duration-500">

                  {/* TITLE */}
                  <h3
                    className="
                      font-semibold
                      text-lg
                      text-[#1b2b5a]
                      mb-3
                      transition-colors
                      duration-300
                      group-hover:text-primary
                    "
                  >
                    {item.unit_name}
                  </h3>

                  {/* ADDRESS */}
                  <div
                    className="
                      flex items-start gap-2
                      text-sm text-gray-600
                      mb-3
                    "
                  >
                    <IconMapPin
                      size={16}
                      className="mt-1 shrink-0"
                    />

                    <span>{item.address}</span>
                  </div>

                  {/* PHONE */}
                  <div
                    className="
                      flex items-center gap-2
                      text-sm text-gray-600
                      mb-5
                    "
                  >
                    <IconPhone size={16} />
                    <span>{item.contact_no}</span>
                  </div>

                  {/* BUTTON */}
                  <Link
                    href={`/${targetRoute}/${item.unit_name
                      ?.replace("-", "")
                      .trim()
                      .replace(/\s+/g, "-")
                      .toLowerCase()}/${encrypt_id}`}
                    className="
                      relative overflow-hidden
                      inline-flex items-center gap-3
                      border border-foreground/30
                      rounded-full
                      px-6 py-3
                      text-sm
                      group/btn
                    "
                  >

                    {/* TOP LEFT ANIMATION */}
                    <span
                      className="
                        absolute top-0 left-0
                        w-full h-full
                        bg-primary
                        -translate-x-full
                        -translate-y-full
                        group-hover/btn:translate-x-0
                        group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                      "
                    />

                    {/* BOTTOM RIGHT ANIMATION */}
                    <span
                      className="
                        absolute bottom-0 right-0
                        w-full h-full
                        bg-primary
                        translate-x-full
                        translate-y-full
                        group-hover/btn:translate-x-0
                        group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                      "
                    />

                    {/* BUTTON TEXT */}
                    <span
                      className="
                        relative z-10
                        flex items-center gap-2
                        group-hover/btn:text-white
                        transition-colors duration-300
                      "
                    >
                      Explore More
                      <IconArrowRight size={16} />
                    </span>
                  </Link>
                </div>
              {/* </div> */}
              </Link>
            );
          })}

          {/* =========================
              EMPTY STATE
          ========================== */}
          {units.length === 0 && (
            <div className="col-span-full text-center text-gray-500">
              No hospitals found for this state.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}