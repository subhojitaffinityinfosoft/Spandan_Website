"use client";

import { useRef } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  IconArrowRight,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconPhone,
  IconShieldCheck,
} from "@tabler/icons-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination } from "swiper/modules";

import type { Swiper as SwiperInstance } from "swiper";

import "swiper/css";
import "swiper/css/pagination";

/* =========================================================
   TYPES
========================================================= */

export type HealthPackage = {
  id: string | number;

  schemeName: string;

  subtitle?: string | null;

  bannerImage: string;

  tags?: string[];

  tests: string[];

  highlightedTests?: string[];

  callNumber?: string | null;

  knowMoreUrl?: string | null;
};

type HealthPackageSwiperProps = {
  packages: HealthPackage[];

  title?: string;

  subtitle?: string;

  className?: string;
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function HealthPackageSwiper({
  packages,
  title = "Health Packages",
  subtitle = "Comprehensive health checkups designed for preventive care and early detection.",
  className = "",
}: HealthPackageSwiperProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);

  if (!packages?.length) {
    return null;
  }

  return (
    <section
      className={`w-full py-12 sm:py-14 lg:py-16 ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-0 sm:px-6 lg:px-8">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-8 text-center sm:mb-10">

          {/* Badge */}

          <div
            className="
              mb-3
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-[#3E7C74]/20
              bg-[#3E7C74]/5
              px-3
              py-1.5
            "
          >
            <IconShieldCheck
              size={15}
              stroke={1.8}
              className="text-[#3E7C74]"
            />

            <span
              className="
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-[#3E7C74]
              "
            >
              Preventive Healthcare
            </span>
          </div>

          {/* Heading */}

          <h2
            className="
              text-2xl
              font-bold
              tracking-tight
              text-[#071B3D]
              sm:text-3xl
              lg:text-[34px]
            "
          >
            {title}
          </h2>

          {/* Subtitle */}

          {subtitle && (
            <p
              className="
                mx-auto
                mt-3
                max-w-2xl
                text-sm
                leading-6
                text-slate-500
                sm:text-[15px]
              "
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* =====================================================
            SLIDER
        ===================================================== */}

        <div className="relative">

          {/* ===================================================
              PREVIOUS BUTTON
          =================================================== */}

          <button
            type="button"
            aria-label="Previous health package"
            onClick={() => swiperRef.current?.slidePrev()}
            className="
              absolute
              left-0
              top-1/2
              z-30
              hidden
              h-10
              w-10
              -translate-x-1/2
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              border
              border-slate-200
              bg-white
              text-[#0B2A5B]
              shadow-[0_5px_20px_rgba(7,27,61,0.14)]
              transition-all
              duration-200
              hover:border-[#0B2A5B]
              hover:bg-[#0B2A5B]
              hover:text-white
              lg:flex
            "
          >
            <IconChevronLeft
              size={20}
              stroke={1.8}
            />
          </button>

          {/* ===================================================
              NEXT BUTTON
          =================================================== */}

          <button
            type="button"
            aria-label="Next health package"
            onClick={() => swiperRef.current?.slideNext()}
            className="
              absolute
              right-0
              top-1/2
              z-30
              hidden
              h-10
              w-10
              translate-x-1/2
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              border
              border-slate-200
              bg-white
              text-[#0B2A5B]
              shadow-[0_5px_20px_rgba(7,27,61,0.14)]
              transition-all
              duration-200
              hover:border-[#0B2A5B]
              hover:bg-[#0B2A5B]
              hover:text-white
              lg:flex
            "
          >
            <IconChevronRight
              size={20}
              stroke={1.8}
            />
          </button>

          {/* ===================================================
              SWIPER
          =================================================== */}

          <Swiper
            modules={[Pagination, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            slidesPerView={1}
            slidesPerGroup={1}
            spaceBetween={16}
            speed={500}
            grabCursor
            watchOverflow
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              /* -----------------------------------------------
                 MOBILE
              ------------------------------------------------ */

              0: {
                slidesPerView: 1,
                slidesPerGroup: 1,
                spaceBetween: 16,
              },

              /* -----------------------------------------------
                 SMALL TABLET
              ------------------------------------------------ */

              640: {
                slidesPerView: 1,
                slidesPerGroup: 1,
                spaceBetween: 18,
              },

              /* -----------------------------------------------
                 TABLET
              ------------------------------------------------ */

              768: {
                slidesPerView: 2,
                slidesPerGroup: 1,
                spaceBetween: 20,
              },

              /* -----------------------------------------------
                 DESKTOP
              ------------------------------------------------ */

              1280: {
                slidesPerView: 3,
                slidesPerGroup: 1,
                spaceBetween: 22,
              },
            }}
            className="
              health-package-swiper
              !w-full
              !overflow-hidden
              !pb-12
            "
          >
            {packages.map((item) => (
              <SwiperSlide
                key={item.id}
                className="!h-[630px]"
              >
                <HealthPackageCard packageData={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CARD
========================================================= */

function HealthPackageCard({
  packageData,
}: {
  packageData: HealthPackage;
}) {
  const {
    schemeName,
    subtitle,
    bannerImage,
    tags = [],
    tests = [],
    highlightedTests = [],
    callNumber,
    knowMoreUrl,
  } = packageData;

  const cleanPhoneNumber = callNumber
    ? callNumber.replace(/\s/g, "")
    : "";

  return (
    <article
      className="
        group
        flex
        h-[630px]
        w-full
        min-h-0
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-[0_8px_30px_rgba(7,27,61,0.07)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[0_15px_40px_rgba(7,27,61,0.11)]
      "
    >

      {/* =====================================================
          IMAGE
      ===================================================== */}

      <div
        className="
          relative
          h-[150px]
          shrink-0
          overflow-hidden
          bg-slate-100
        "
      >
        <Image
          src={bannerImage}
          alt={schemeName}
          fill
          sizes="
            (max-width: 767px) 100vw,
            (max-width: 1279px) 50vw,
            33vw
          "
          className="
            object-cover
            transition-transform
            duration-500
            group-hover:scale-[1.04]
          "
        />

        {/* Image Overlay */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-[#071B3D]/95
            via-[#0B2A5B]/65
            to-transparent
          "
        />

        {/* Bottom Fade */}

        <div
          className="
            absolute
            inset-x-0
            bottom-0
            h-16
            bg-gradient-to-t
            from-white
            to-transparent
          "
        />

        {/* Package Name */}

        <div className="absolute inset-x-0 bottom-4 px-5">
          <h3
            className="
              max-w-[90%]
              text-xl
              font-bold
              leading-tight
              text-white
              drop-shadow-sm
            "
          >
            {schemeName}
          </h3>
        </div>
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div
        className="
          flex
          min-h-0
          flex-1
          flex-col
          px-5
          pb-5
          pt-4
        "
      >

        {/* ===================================================
            TAGS
        =================================================== */}

        <div className="mb-3 min-h-[26px] shrink-0">

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">

              {tags.slice(0, 2).map((tag, index) => (
                <span
                  key={`${tag}-${index}`}
                  className="
                    inline-flex
                    items-center
                    rounded-md
                    border
                    border-dashed
                    border-[#3E7C74]/45
                    bg-[#3E7C74]/5
                    px-2.5
                    py-1
                    text-[11px]
                    font-semibold
                    text-[#3E7C74]
                  "
                >
                  {tag}
                </span>
              ))}

            </div>
          )}

        </div>

        {/* ===================================================
            DESCRIPTION
        =================================================== */}

        <p
          className="
            mb-4
            h-[60px]
            shrink-0
            overflow-hidden
            text-[13px]
            leading-5
            text-slate-500
          "
        >
          {subtitle ||
            "Comprehensive health check with lab tests and imaging. Designed for early detection and preventive care."}
        </p>

        {/* ===================================================
            TEST HEADER — FIXED
        =================================================== */}

        <div
          className="
            mb-2.5
            flex
            h-[32px]
            shrink-0
            items-center
            justify-between
            border-b
            border-slate-100
            pb-2.5
          "
        >
          <h4 className="text-sm font-bold text-[#071B3D]">
            Tests Included
          </h4>

          <span className="text-[11px] font-medium text-slate-400">
            {tests.length} Tests
          </span>
        </div>

        {/* ===================================================
            TEST ITEMS — ONLY THIS AREA SCROLLS
        =================================================== */}

        <div className="relative h-[175px] shrink-0">

          {/* Scroll Container */}

          <div
            className="
              h-full
              overflow-x-hidden
              overflow-y-auto
              pr-1
              [scrollbar-color:#cbd5e1_transparent]
              [scrollbar-width:thin]
            "
          >
            {tests.length > 0 ? (
              <ul className="space-y-1">

                {tests.map((test, index) => {
                  const isHighlighted =
                    highlightedTests.includes(test);

                  /* -------------------------------------------
                     Highlighted Test Heading
                  ------------------------------------------- */

                  if (isHighlighted) {
                    return (
                      <li
                        key={`${test}-${index}`}
                        className="
                          mt-1.5
                          border-b
                          border-dashed
                          border-[#3E7C74]/30
                          bg-[#3E7C74]/5
                          px-2.5
                          py-1.5
                          text-[11px]
                          font-bold
                          uppercase
                          tracking-wide
                          text-[#3E7C74]
                        "
                      >
                        {test}
                      </li>
                    );
                  }

                  /* -------------------------------------------
                     Normal Test
                  ------------------------------------------- */

                  return (
                    <li
                      key={`${test}-${index}`}
                      className="
                        flex
                        items-start
                        gap-2
                        rounded-md
                        px-1.5
                        py-1
                        text-[12px]
                        leading-5
                        text-slate-600
                        transition-colors
                        hover:bg-slate-50
                      "
                    >
                      <span
                        className="
                          mt-[3px]
                          flex
                          h-[15px]
                          w-[15px]
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-[#3E7C74]/10
                          text-[#3E7C74]
                        "
                      >
                        <IconCheck
                          size={10}
                          stroke={2.5}
                        />
                      </span>

                      <span>{test}</span>
                    </li>
                  );
                })}

              </ul>
            ) : (
              <div
                className="
                  flex
                  h-full
                  items-center
                  justify-center
                  text-center
                  text-xs
                  text-slate-400
                "
              >
                Test details will be updated soon.
              </div>
            )}
          </div>

          {/* =================================================
              BOTTOM BLUR / FADE
          ================================================= */}

          <div
            className="
              pointer-events-none
              absolute
              bottom-6
              left-0
              right-1
              z-10
              h-9
              bg-gradient-to-t
              from-white
              via-white/80
              to-transparent
            "
          />

        </div>

        {/* ===================================================
            CTA — FIXED AT BOTTOM
        =================================================== */}

        <div
          className="
            mt-auto
            grid
            shrink-0
            grid-cols-2
            gap-2.5
            border-t
            border-slate-100
            pt-4
          "
        >

          {/* =================================================
              CALL NOW
          ================================================= */}

          <Link
            href={
              cleanPhoneNumber
                ? `tel:${cleanPhoneNumber}`
                : "#"
            }
            className="
              inline-flex
              h-10
              items-center
              justify-center
              gap-1.5
              rounded-lg
              border
              border-[#0B2A5B]
              bg-[#0B2A5B]
              px-3
              text-xs
              font-semibold
              text-white
              transition-all
              duration-200
              hover:bg-[#071B3D]
            "
          >
            <IconPhone
              size={15}
              stroke={1.8}
            />

            <span>Call Now</span>
          </Link>

          {/* =================================================
              KNOW MORE
          ================================================= */}

          <Link
            href={knowMoreUrl || "#"}
            className="
              inline-flex
              h-10
              items-center
              justify-center
              gap-1.5
              rounded-lg
              border
              border-slate-200
              bg-white
              px-3
              text-xs
              font-semibold
              text-[#0B2A5B]
              transition-all
              duration-200
              hover:border-[#0B2A5B]
              hover:bg-[#0B2A5B]/5
            "
          >
            <span>Know More</span>

            <IconArrowRight
              size={15}
              stroke={1.8}
            />
          </Link>

        </div>
      </div>
    </article>
  );
}