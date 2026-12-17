"use client";

import { motion } from "framer-motion";

import {
    Swiper,
    SwiperSlide,
} from "swiper/react";

import {
    Autoplay,
    Navigation,
    EffectCoverflow,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

import { IService } from "@/types/service";
import Link from "next/link";
import { encryptParam } from "@/lib/routeCrypto";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface Props {
    services: IService[];
}

export default function ServiceSwiper({ services }: Props) {
    const pathname = usePathname();
const firstSegment = pathname.split('/')[1];
  let targetRoute = "spandan-hospital"; // Default
  
  if (firstSegment.startsWith("spandan_")) { targetRoute = firstSegment; } 
  else if (firstSegment === "diagnostic") { targetRoute = "spandan-diagnostic"; } 
  else if (firstSegment === "ppp") { targetRoute = "spandan-ppp"; }
    return (
        <section className="bg-slate-50 py-16">
            <div className="mx-auto max-w-7xl px-4">

                {/* Title */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.5,
                    }}
                    viewport={{
                        once: true,
                    }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                        Our Diagnostic Services
                    </h2>

                    <p className="mt-3 text-slate-500">
                        Complete healthcare and diagnostic solutions
                    </p>
                </motion.div>

                <Swiper
                    modules={[
                        Autoplay,
                        Navigation,
                        EffectCoverflow,
                    ]}
                    effect="coverflow"
                    centeredSlides
                    grabCursor
                    loop={services.length > 4}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    navigation
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 120,
                        modifier: 2,
                        slideShadows: false,
                    }}
                    breakpoints={{
                        320: {
                            slidesPerView: 1.2,
                            spaceBetween: 20,
                        },

                        640: {
                            slidesPerView: 2,
                            spaceBetween: 25,
                        },

                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 30,
                        },

                        1280: {
                            slidesPerView: 4,
                            spaceBetween: 35,
                        },
                    }}
                    className="pb-14"
                >
                    {services.map((service: any, index) => {

                        // Safely get image URL
                        const imageUrl = service.file_path?.trim() || null;

                        return (
                            <SwiperSlide key={service.id}>
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 30,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: index * 0.05,
                                    }}
                                    viewport={{
                                        once: true,
                                    }}
                                >
                                    <article
                                        className="
                                            group
                                            relative
                                            overflow-hidden
                                            rounded-3xl
                                            border
                                            border-slate-100
                                            bg-white
                                            p-8
                                            shadow-sm
                                            transition-all
                                            duration-300
                                            hover:-translate-y-2
                                            hover:shadow-xl
                                        "
                                    >
                                        <div className="relative">

                                            {/* =========================
                                                SERVICE IMAGE
                                            ========================== */}
                                            <div
                                                className="
                                                    relative
                                                    mb-6
                                                    h-[200px]
                                                    w-full
                                                    overflow-hidden
                                                    rounded-2xl
                                                    bg-slate-100
                                                    sm:h-[220px]
                                                    lg:h-[200px]
                                                "
                                            >
                                                {imageUrl ? (
                                                    <Image
                                                        src={imageUrl}
                                                        alt={`${service.service_name} diagnostic service`}
                                                        fill
                                                        sizes="
                                                            (max-width: 639px) 80vw,
                                                            (max-width: 1023px) 45vw,
                                                            (max-width: 1279px) 30vw,
                                                            280px
                                                        "
                                                        className="
                                                            object-cover
                                                            object-center
                                                            transition-transform
                                                            duration-500
                                                            group-hover:scale-105
                                                        "
                                                    />
                                                ) : (
                                                    <div
                                                        className="
                                                            flex
                                                            h-full
                                                            w-full
                                                            items-center
                                                            justify-center
                                                            bg-primary
                                                            text-5xl
                                                            font-bold
                                                            text-white
                                                        "
                                                    >
                                                        {service.service_name
                                                            ?.charAt(0)
                                                            ?.toUpperCase() || "S"}
                                                    </div>
                                                )}
                                            </div>

                                            {/* =========================
                                                SERVICE NAME
                                            ========================== */}
                                            <h3
                                                className="
                                                    text-xl
                                                    font-semibold
                                                    text-slate-900
                                                "
                                            >
                                                {service.service_name}
                                            </h3>

                                            {/* =========================
                                                DESCRIPTION
                                            ========================== */}
                                            <p
                                                className="
                                                    mt-3
                                                    text-sm
                                                    leading-relaxed
                                                    text-slate-500
                                                "
                                            >
                                                Advanced{" "}
                                                {service.service_name}{" "}
                                                diagnostic service with modern
                                                healthcare technology.
                                            </p>

                                            {/* =========================
                                                LINK
                                            ========================== */}
                                            <Link
                                                href={`/${targetRoute}/${service.unitdetails?.unit_name
                                                    ?.replace("-", "")
                                                    .trim()
                                                    .replace(/\s+/g, "-")
                                                    .toLowerCase()}/${encryptParam(
                                                    service.unit_id
                                                )}/service/${service.service_name
                                                    }/${encryptParam(
                                                    service.id
                                                )}`}
                                                className="
                                                    mt-6
                                                    inline-block
                                                    text-sm
                                                    font-medium
                                                    text-primary
                                                    hover:underline
                                                "
                                            >
                                                Explore Service →
                                            </Link>
                                        </div>
                                    </article>
                                </motion.div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </section>
    );
}