"use client";

import Image from "next/image";
import { IconLink } from "@tabler/icons-react";
import { DoctorList } from "@/types/doctor";
import { useState } from "react";
type Props = {
  doctor:DoctorList | undefined
}
export default function DoctorHeader({ doctor }:Props ) {
    const [imageSrc, setImageSrc] = useState(doctor?.doctor_image || "/images/dummy-doctor.jpg");
  
  return (
    <div className="w-full bg-background  py-6">
  
  {/* Inner container */}
  <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        
        {/* LEFT SECTION */}
        <div className="flex items-center gap-6">
          
          {/* IMAGE WITH BACKGROUND */}
          <div className="relative">
            {/* background circle */}
            <div className="absolute inset-0 bg-gray-200 rounded-full scale-110"></div>

            {/* actual image */}
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white">
              <Image
                      blurDataURL="/images/placeholder.png"
                src={imageSrc}
                alt={doctor?.doctor_name || 'Doctor Of Spandan Hospital'}
                fill
                className="object-cover"
                onError={() => {
                  setImageSrc("/images/dummy-doctor.jpg");
                }}
              />
            </div>
          </div>

          {/* TEXT */}
          <div>
            <h2 className="text-2xl font-semibold text-primary">
              {doctor?.doctor_name}
            </h2>

            <p className="text-sm text-gray-600 mt-1">
              {doctor?.unit_name} | {doctor?.department_name}
              
            </p>

            {/* TAGS */}
            <div className="flex gap-2 mt-3">
              <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-md">{doctor?.degree}</span>
{/*              
              <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-md">
                Sports Injury
              </span> */}
            </div>
          </div>
        </div>

        {/* RIGHT ICON */}
        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-red-400 text-red-400 hover:bg-red-50 transition">
          <IconLink size={18} />
        </button>
      </div>
    </div>
  );
}