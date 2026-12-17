// import { useUnitTypeStore } from "@/store/useUnitTypeStore"
import SwiperClient from "./SwiperClient"
import Image from "next/image"

async function getSlides() {
  return [
    { id: 1, title: "Best Doctors", image: "/images/slide1.jpg" },
    { id: 2, title: "Modern Hospitals", image: "/images/slide2.jpg" },
    { id: 3, title: "Advanced Diagnostics", image: "/images/slide3.jpg" },
  ]
}

export default async function SwiperWrapper() {

 

  return (
    <section className="w-full">

      {/* SEO content visible to crawlers */}
      {/* <div className="hidden">
        {md_unit_type.map((slide) => (
          <div key={slide.id}>
            <Image 
            src={slide.fileUrl} 
            alt={slide.type} />
            <h2>{slide.type}</h2>
          </div>
        ))}
      </div> */}

      {/* Interactive slider */}
      <SwiperClient />

    </section>
  )
}