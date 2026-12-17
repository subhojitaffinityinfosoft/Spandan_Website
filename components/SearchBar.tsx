"use client";

import { IconSearch } from "@tabler/icons-react";

export default function SearchBar() {
  return (
    <section className="bg-[#ffffff]">
      <div className="w-full max-w-4xl mx-auto ">
          <h2 className="text-[26px] md:text-[30px] text-center font-light text-[#1f2a44] mt-8 mb-4">
                Our Hospitals & Diagnostic Network
            </h2>
            <div className="max-w-4xl ">
                    {/* <div className="flex items-center bg-background/20 backdrop-blur-lg border border-background/30 rounded-full px-4 py-1 shadow-lg"> */}
                    <div className="flex items-center
                        bg-[#0997db7d]
                        border border-[3px] border-[#32226e] rounded-full pl-2 pr-2 py-[3px] shadow-lg">

                    

                    <input
                        type="text"
                        placeholder="Search for Doctors, Specialities and Health Checkups..."
                        className="w-full bg-transparent placeholder:font-light text-[1rem] outline-none text-sm text-background placeholder-background/70 px-3"
                    />

                    <button className="bg-tertiary text-background text-sm px-1.5 py-1.5 rounded-full hover:scale-105 transition">
                        <IconSearch className="text-background/80" size={18} />
                    </button>

                    </div>
            </div>

      </div>
      </section>
  );
}