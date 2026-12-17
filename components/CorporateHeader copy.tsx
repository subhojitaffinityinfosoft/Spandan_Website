"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { IconChevronDown, IconPlus, IconArrowRight, IconCalendarPlus } from "@tabler/icons-react";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useMenuStore } from "@/store/useMenuStore";

export default function CorporateHeader() {
  const menu = useMenuStore(m => m.corporate_menu);
  const [active, setActive] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [headerHover, setHeaderHover] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);

  const [dropdownPos, setDropdownPos] = useState({ left: 0 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = active !== null || scrolled || headerHover;

  const headerHeight =
    headerRef.current?.getBoundingClientRect().height || 80;

  const handleEnter = (e: React.MouseEvent, id: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    setActive(id);

    const rect = e.currentTarget.getBoundingClientRect();
    setDropdownPos({ left: rect.left });
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActive(null);
    }, 150);
  };

  return (
    <motion.header
      ref={headerRef}
      onMouseEnter={() => setHeaderHover(true)}
      onMouseLeave={() => setHeaderHover(false)}
      animate={{
        backgroundColor: isActive
          ? "rgba(255,255,255,1)"
          : "rgba(255,255,255,0)",
        backdropFilter: isActive ? "blur(12px)" : "blur(0px)",
        boxShadow: isActive
          ? "0 8px 30px rgba(0,0,0,0.08)"
          : "0 0px 0px rgba(0,0,0,0)",
      }}
      transition={{ duration: 0.35 }}
      className="fixed top-0 w-full z-[9999]"
    >
      <div className="relative max-w-6xl mx-auto flex items-center justify-between">

        {/* LOGO */}
        <img
          src="/logo.png"
          alt="logo" width={80}
          height={40}
          className={` transition ${
            isActive ? "" : "filter brightness-0 invert"
          }`}
        />

        {/* NAV */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium relative">
          {menu.map((item) => {
            const hasSub = item.dashsubmenu?.length > 0;

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={(e) => handleEnter(e, item.id)}
                onMouseLeave={handleLeave}
              >
                {/* Parent */}
                <Link
                  href={item.menu_link || "#"}
                  className={`relative flex items-center gap-0 py-2 transition-colors duration-300 text-xs font-medium ${
                    isActive ? "text-foreground" : "text-background"
                  } hover:text-primary`}
                >
                  {item.caption.toUpperCase()}
                  {hasSub && <IconChevronDown size={16} />}

                  {/* ✅ FIXED UNDERLINE (STATE BASED) */}
                  <span
                    className={`absolute left-0 bottom-0 h-[2px] bg-primary transition-all duration-300 ${
                      active === item.id ? "w-full" : "w-0"
                    }`}
                  />
                </Link>

                {/* DROPDOWN */}
                <AnimatePresence>
                  {active === item.id && hasSub && (
                    <motion.div
                      onMouseEnter={() => {
                        if (timeoutRef.current) clearTimeout(timeoutRef.current);
                      }}
                      onMouseLeave={handleLeave}
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="
                        fixed
                        w-max
                        bg-background text-foreground
                        shadow-lg rounded-b-lg border border-secondary
                        overflow-hidden
                        z-[9999]
                      "
                      style={{
                        top: headerHeight,
                        left: dropdownPos.left,
                      }}
                    >
                      <div className="flex flex-col">
                        {item.dashsubmenu.map((sub, index) => {
                          const isLast =
                            index === item.dashsubmenu.length - 1;

                          return (
                            <Link
                              key={sub.id}
                              href={sub.menu_link || "#"}
                              className={`
                                px-4 py-2 text-sm
                                whitespace-nowrap
                                hover:bg-primary hover:text-background
                                transition
                                ${!isLast ? "border-b border-secondary" : ""}
                              `}
                            >
                              {sub.caption}
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* RIGHT SIDE */}
       {/* RIGHT SIDE */}
            <div className="flex items-center gap-3">

              {/* Appointment */}
              {/* <motion.button
                whileHover={{ scale: 1.05 }}
                className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm transition ${
                  isActive
                    ? "bg-primary text-background"
                    : "bg-background text-foreground"
                }`}
              >
                Appointment
                <IconPlus size={16} />
              </motion.button> */}

              <Link href={'/appointment'} className="hidden md:flex  items-center gap-2  rounded-full text-sm transition
                  bg-primary text-background group/btn
                align-middle appearance-none  capitalize  text-center text-[14px] font-light  relative  px-[20px] py-[13px]  duration-500 ease-in-out overflow-hidden outline-none
                  
                  ">
                      <span
                        className="
                        absolute top-0 left-0 w-full h-full
                        bg-[#031b4e]
                        -translate-x-full -translate-y-full
                        group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>

                    {/* Bottom-right color */}
                    <span
                        className="
                        absolute bottom-0 right-0 w-full h-full
                        bg-[#031b4e]
                        translate-x-full translate-y-full
                        group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>
                      <span className="group-hover/btn:text-background z-10">Appointment</span>
                <IconCalendarPlus size={20} className="group-hover/btn:text-background z-10"/>
              </Link>

              
              <button
                 
                  className="
                    flex items-center justify-center
                    w-10 h-10
                    rounded-full
                    bg-tertiary text-background
                    shadow-md
                    hover:bg-tertiary/60
                    transition
                  "
                  title="Ambulance Service"
                >
                   <Image
                    src={'/ambulance.gif'}
                    alt="Spndan Hospital Ambulance"
                    width={30}
                    height={30}
                    className="filter brightness-0 invert"
                  />
                </button>

              {/* Sign In */}
               <Link href={'/home'}
                className={`flex items-center gap-2 px-4 py-2 rounded-full group/btn_signIn text-sm border transition relative overflow-hidden ${
                  isActive
                    ? "border-primary text-foreground  hover:text-background"
                    : "border-primary  bg-background text-foreground hover:bg-background hover:text-foreground"
                }`}
              >
                 <span
                        className="
                        absolute top-0 left-0 w-full h-full
                        bg-[#031b4e]
                        -translate-x-full -translate-y-full
                        group-hover/btn_signIn:translate-x-0 group-hover/btn_signIn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>

                    {/* Bottom-right color */}
                    <span
                        className="
                        absolute bottom-0 right-0 w-full h-full
                        bg-[#031b4e]
                        translate-x-full translate-y-full
                        group-hover/btn_signIn:translate-x-0 group-hover/btn_signIn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>
                      <span className="group-hover/btn_signIn:text-background z-10 ">Sign In</span>
                {/* <IconArrowRight size={16} className="group-hover/btn_signIn:text-background z-10"/> */}
                <Image
                  src={'/images/signIn.png'} className="group-hover/btn_signIn:z-10"
                  height={25}
                  width={25}
                  alt="Spandan Hospital Sign In"
                />
              </Link>

            </div>

      </div>
    </motion.header>
  );
}