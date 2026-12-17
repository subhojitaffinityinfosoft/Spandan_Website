"use client";

import Image from "next/image";
import Link from "next/link";
import { encryptParam } from "@/lib/routeCrypto";
import { SwiperSlide } from "swiper/react";
import Carousel from "./Carousel"; // Using your custom Carousel component
import { IconArrowRight } from "@tabler/icons-react";
import { usePathname } from "next/navigation";

interface ServiceItem {
  id: number;
  service_name: string;
  name?: string;
  file_path: string;
  banner_file_path?: string;
  details?: string;
  desc?: string;
}

interface ServiceSliderProps {
  data: ServiceItem[];
  unitId?: string;
  unitName?: string;
}

export default function ServiceSlider({ data, unitId, unitName }: ServiceSliderProps) {
  const pathname = usePathname();
const firstSegment = pathname.split('/')[1];
  let targetRoute = "spandan-hospital"; // Default
  
  if (firstSegment.startsWith("spandan_")) { targetRoute = firstSegment; } 
  else if (firstSegment === "diagnostic") { targetRoute = "spandan-diagnostic"; } 
  else if (firstSegment === "ppp") { targetRoute = "spandan-ppp"; }
  if (!data || data.length === 0) return null;

  return (
    <section className="py-20 bg-gradient-to-b from-[#f8fafc] to-white relative overflow-hidden">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Matched max-w-7xl to align perfectly with your EquipmentSlider */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center md:text-left mb-12">
          <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">
            Comprehensive Care
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0c2c68] tracking-tight">
            Our Premium Services
          </h2>
        </div>

        {/* Using Your Custom Carousel */}
        <div className="relative">
          <Carousel slidesPerView={3.5}>
            {data.map((item) => {
              const title = item.service_name || item.name || "Service Details";
              const safeName = title.trim().replace(/\s+/g, "-").toLowerCase();
              const href = unitId 
                ? `/${targetRoute}/${unitName}/${unitId}/service/${safeName}/${encryptParam(item.id)}`
                : `/service/${safeName}/${encryptParam(item.id)}`;
              const imageUrl = item.file_path || item.banner_file_path || "/images/logo.png";

              return (
                // Added py-5 and px-2 so the premium shadow doesn't get cut off by overflow
                <SwiperSlide key={item.id} className="flex h-auto py-5 px-2">
                  <Link href={href} className="block h-full group w-full">
                    <div className="bg-white rounded-[2rem] p-6 h-full flex flex-col border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                      
                      {/* Hover Gradient Overlay inside card */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Image Circle */}
                      <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-6 bg-[#f8fafc] group-hover:scale-[1.02] transition-transform duration-500">
                      {/* <div className="relative w-20 h-20 rounded-2xl overflow-hidden mb-6 bg-[#f8fafc] shadow-inner p-1 group-hover:scale-105 transition-transform duration-500">
                        <div className="relative w-full h-full rounded-xl overflow-hidden"> */}
                          <Image
                            src={imageUrl}
                            alt={title}
                            fill
                            unoptimized={true}
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                          />
                        {/* </div> */}
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-[#0b2a5b] mb-3 line-clamp-2 leading-tight">
                        {title}
                      </h3>

                      <div 
                        className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3"
                        dangerouslySetInnerHTML={{ __html: item.details || item.desc || "Learn more about our specialized medical services and treatments." }}
                      />

                      {/* Footer / Action */}
                      <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-4">
                        <span className="text-primary font-semibold text-sm group-hover:tracking-wide transition-all duration-300">
                          Explore Service
                        </span>
                        <div className="w-8 h-8 rounded-full bg-[#f8fafc] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <IconArrowRight size={16} stroke={3} className="-translate-x-0.5 group-hover:translate-x-0 transition-transform" />
                        </div>
                      </div>

                    </div>
                  </Link>
                </SwiperSlide>
              );
            })}
          </Carousel>
        </div>
      </div>
    </section>
  );
}