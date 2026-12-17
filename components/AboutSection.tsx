'use client';
// import { unitDetailsResponseRoot } from "@/types/unitDetails";
import Image from "next/image";
import HtmlRenderer from "./HtmlRenderer";
import { useUnitTypeStore } from "@/store/useUnitTypeStore";
import NoDataFound from "./AppNoDataFound";
// type props = {
//     data:unitDetailsResponseRoot
// }
export default function AboutSection() {
  const {particular_unit_master_dtls} = useUnitTypeStore();
  return (
    particular_unit_master_dtls ? <section className="w-full bg-[#ffffff] py-16">
      {/* Container with side spacing */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Title */}
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-5xl font-semibold text-[#0b2a5b]">
            {particular_unit_master_dtls.unit_name}
          </h3>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
          {particular_unit_master_dtls.page_desc}
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* Left Content */}
          <div >
                <HtmlRenderer
                    htmlContent={particular_unit_master_dtls?.description}
                />
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[300px] md:h-[350px] rounded-2xl overflow-hidden shadow-lg">
            <Image
               src={particular_unit_master_dtls.back_image_Url || "/images/placeholder.png"}
                alt={`${particular_unit_master_dtls.unit_name} hospital overview`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="/images/placeholder.png"
                className="object-cover"
            />

            {/* Optional overlay */}
            <div className="absolute inset-0 " />
          </div>
        </div>
      </div>
    </section> : <NoDataFound/>
  );
}