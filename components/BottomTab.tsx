"use client";

import { IconCalendar, IconFileText, IconHome } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";

const tabs = [
  {
    id: "hospitals",
    label: "Hospitals & Diagnostics",
    icon: IconHome,
    target:"",
    url:"/category/spandan-hospitals/U2FsdGVkX1-bmI0jeM2JczWgvhlqGIET-KbLikmtiYA"
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: IconCalendar,
    target:"",
    url:"/appointment"
  },
  {
    id: "reports",
    label: "Test & Reports",
    icon: IconFileText,
    target:"_blank",
    url:"https://report.spandanerp.com/"
  },
];
export default function BottomTab() {
  const [active, setActive] = useState("appointments");
  const activeIndex = tabs.findIndex((t) => t.id === active);

  return (
    <div className="fixed bottom-3 left-0 w-full flex justify-center z-50 md:hidden px-3">
      
      {/* 🌫️ Floating Glass Container */}
      <div className="relative w-full max-w-md flex items-center justify-between px-2 py-2 rounded-2xl backdrop-blur-xl bg-white/70 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/30">
        
        {/* 🔵 Magnetic Pill Indicator */}
        <div
          className="absolute top-1 h-[4px] w-10 bg-primary rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_2px_10px_rgba(0,0,0,0.2)]"
          style={{
            left: `calc(${(activeIndex + 0.5) * (100 / tabs.length)}% - 20px)`,
          }}
        />

        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;

          return (
            <Link href={tab.url} 
            target={tab.target}
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className="relative flex flex-col items-center justify-center flex-1 py-2"
            >
              {/* ✨ Active background glow */}
              {isActive && (
                <div className="absolute inset-0 bg-primary/10 rounded-xl blur-sm" />
              )}

              {/* 🔘 Icon */}
              <Icon
                size={22}
                className={`relative z-10 transition-all duration-300 ${
                  isActive
                    ? "text-primary scale-110"
                    : "text-gray-500 scale-100"
                }`}
              />

              {/* 🏷 Label */}
             <span
  className={`relative z-10 text-[11px] mt-1 leading-tight text-center truncate w-full px-1 ${
    isActive
      ? "text-primary font-semibold"
      : "text-gray-500"
  }`}
>
  {tab.label}
</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}