// app/components/ServiceSection.tsx

import { IService } from "@/types/service";
import Image from "next/image";
import HtmlRenderer from "./HtmlRenderer";

type ServiceProps = {
  service: IService
};

export default function ServiceSection({
  service,
}: ServiceProps) {
  console.log("service");
  console.log(service);
  return (
    <section
      className="relative overflow-hidden bg-[#f7f7f7] py-16 md:py-24"
      aria-labelledby="service-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <h1
            id="service-heading"
            className="text-4xl font-bold tracking-tight text-[#0c2c68] sm:text-5xl lg:text-6xl"
          >
            {service.service_name} service
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
            {service.short_desc}
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          {service.details && <div className="order-2 lg:order-1">
            <div className="space-y-6">
              <HtmlRenderer
                htmlContent={service.details}
              />
            </div>
          </div>}

          {/* Right Image Card */}
          <div className="order-1 lg:order-2">
            <div className="group relative overflow-hidden rounded-3xl bg-white shadow-2xl">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={`${service.sev_banner_image_Url || service.sev_image_Url}`}
                  alt={`${service.service_name} service at Spandan Hospital Kolkata`}
                  fill
                  priority={false}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent" />

              {/* Badge */}
              {/* <div className="absolute bottom-5 left-5 rounded-xl bg-white/90 px-4 py-2 backdrop-blur-md">
                <p className="text-sm font-semibold text-[#0c2c68]">
                  Spandan Hospital - Kolkata
                </p>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}