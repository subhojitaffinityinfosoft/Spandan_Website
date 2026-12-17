import { IconArrowRight, IconBuildingHospital, IconFileAnalytics, IconSearch, IconStethoscope, IconUserSearch } from '@tabler/icons-react';
import Link from 'next/link';
import React from 'react'

const SearchWithMenus = () => {
      const menu = [
    {
      title: "Hospitals",
      icon: IconBuildingHospital,
      bg: "bg-[#fff8e6]",
      target:"",
      url:"/hospital/spandan-hospitals/U2FsdGVkX1-bmI0jeM2JczWgvhlqGIET-KbLikmtiYA"
    },
    {
      title: "Diagnostics",
      icon: IconStethoscope,
      bg: "bg-[#e7f2ff]",
      target:"",
      url:"/diagnostic/spandan-diagnostic-centres/U2FsdGVkX19CxQDJkhyIDc1OGgZTGudrQGwnwNTOMDI"
    },
    {
      title: "Find Doctors",
      icon: IconUserSearch,
      bg: "bg-[#def4fa]",
      target:"",
      url:"/appointment"
    },
    {
      title: "Test & Reports",
      icon: IconFileAnalytics,
      bg: "bg-[#fff8e6]",
      target:"_blank",
      url:"https://report.spandanerp.com/"
    },
  ];
  return (
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full px-4 z-20">

            <div className="max-w-7xl mx-auto space-y-17">

            {/* 🔍 SEARCH BAR (reduced width) */}
                <div className="max-w-4xl mx-auto">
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

            {/* 🏥 MENU STRIP */}
            <div className="hidden md:flex max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-xl border border-white/30 backdrop-blur-md">

                {menu.map((item, index) => {
                const Icon = item.icon;

                return (
                    <Link href={item.url}
                    target={item.target}
                    key={index}
                    className={`${item.bg} flex-1 flex items-center px-6 py-4 cursor-pointer gap-5 transition-transform duration-300 hover:scale-105`}
                    >
                       <Icon size={26} />
                    <div className="flex items-center flex-1  justify-between">
                        <span className="font-regular text-base">
                        {item.title}
                        </span>
                        <IconArrowRight color="var(--primary)" size={20} />
                    </div>

                    {/* Arrow */}
                    </Link>
                );
                })}

            </div>

            </div>
        </div>
  )
}

export default SearchWithMenus