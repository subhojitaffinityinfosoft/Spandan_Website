"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ScanInfoStrip from "./ScanInfoStrip";

type ServiceProps = {
  service: any;
  unitName?: string;
};

export default function AppServiceSection({ service, unitName }: ServiceProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const title = service?.service_name || service?.name || "Service Details";
  const imageUrl =
    service?.sev_banner_image_Url || service?.sev_image_Url || "/images/logo.png";
  const cleanUnitName = unitName
    ? decodeURIComponent(unitName).replace(/-/g, " ")
    : "";
  const descriptionHtml =
    service?.details ||
    service?.desc ||
    "<p>We're still putting together the details for this service — check back soon.</p>";

  return (
    <>
      <style jsx>{`
        @keyframes riseIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .rise-in {
          animation: riseIn 0.5s ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .rise-in {
            animation: none;
          }
        }
      `}</style>

      {/* Hero — compact, single image, no fixed/sticky elements */}
      <div className="relative mt-20 h-[0px] min-w-full overflow-hidden sm:h-[300px] mb-2 lg:h-[140px]">
        <Image
          src="/images/doctorteam.png"
          alt="Spandan Hospital medical team"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_20%] md:object-center" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071B3D] via-[#0B2A5B]/55 to-[#0B2A5B]/5" />

        <div className="relative z-10 flex h-full items-end">
          <div className="mx-auto w-full max-w-6xl px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="rise-in mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/70"
            >
              <Link href="/home" className="transition-colors hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              {cleanUnitName && (
                <>
                  <span className="max-w-[120px] truncate sm:max-w-none">
                    {cleanUnitName}
                  </span>
                  <span aria-hidden="true">/</span>
                </>
              )}
              <span>{title}</span>
            </nav>
          </div>
        </div>
      </div>

       <div className="mb-6 flex md:hidden justify-center items-center gap-3 w-full">
          <span className="h-1.5 w-8 rounded-full bg-[#3E7C74]" aria-hidden="true" />
          <h2 className="text-2xl font-semibold text-[#0B2A5B]">{title}</h2>
        </div>

      <ScanInfoStrip/>

      {/* Service details */}
      <section className="">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:pt-7 lg:pb-5">
          <div className="flex flex-col gap-5 md:gap-10 lg:flex-row lg:items-start lg:gap-14">
            {/* Image */}
            <div className="w-full lg:sticky lg:top-24 lg:w-2/5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5 sm:aspect-[16/10] lg:aspect-[4/5]">
                <Image
                  src={imageUrl}
                  alt={`${title} at Spandan Hospital`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>

              {cleanUnitName && (
                <p className="mt-4 text-sm font-medium text-[#3E7C74]">
                  Part of {cleanUnitName}
                </p>
              )}
            </div>

            {/* Overview */}
            <div className="w-full lg:w-3/5">
              <div className="mb-6 hidden md:flex items-center gap-3">
                <span className="h-1.5 w-8 rounded-full bg-[#3E7C74]" aria-hidden="true" />
                <h2 className="text-2xl font-semibold text-[#0B2A5B]">{title}</h2>
              </div>

              <div className="relative">
                <div
                  id="service-overview-content"
                  className={`overflow-hidden transition-[max-height] duration-700 ease-in-out ${
                    isExpanded ? "max-h-[6000px]" : "max-h-[300px] sm:max-h-[340px]"
                  }`}
                >
                  <div
                    className="prose prose-lg prose-slate font-serif text-slate-600 prose-headings:font-sans prose-headings:font-semibold prose-headings:text-[#0B2A5B] prose-a:text-[#3E7C74] prose-a:no-underline hover:prose-a:underline prose-li:marker:text-[#3E7C74]"
                    dangerouslySetInnerHTML={{ __html: descriptionHtml }}
                  />
                </div>

                {!isExpanded && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/90 to-transparent" />
                )}
              </div>

              <div className="mt-8 border-t border-black/5 pt-8">
                <button
                  type="button"
                  onClick={() => setIsExpanded((v) => !v)}
                  aria-expanded={isExpanded}
                  aria-controls="service-overview-content"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0B2A5B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#071B3D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E7C74]"
                >
                  {isExpanded ? "Show less" : "Read more"}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : "group-hover:translate-y-0.5"
                    }`}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}