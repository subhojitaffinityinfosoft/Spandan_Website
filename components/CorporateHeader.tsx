"use client";

import Link from "next/link";
import {
  IconCalendarPlus,
  IconMenu2,
  IconX,
  IconSearch,
  IconPhoneCall,
  IconUser
} from "@tabler/icons-react";
import { useState, useEffect, useRef } from "react";
import { useMenuStore } from "@/store/useMenuStore";
import MobileDrawer from "./MobileDrawer";
import { useUnitTypeStore } from "@/store/useUnitTypeStore";
import { usePathname } from "next/navigation";
import AvatarDropdown from "./AvatarDropdown";
import { useAuthStore } from "@/store/useAuthStore";
import CorporateMenu from "./CorporateMenus";
import { useAccountStore } from "@/store/useAccount";
import AmbulanceModal from "./AmbulanceModal";
import { hospitalData } from "@/data/hospitalData";
import StateDropdown from "./StateDropdown";
import { useStateFilterStore, StateItem } from "@/store/useStateFilterStore";
export default function CorporateHeader({
  is_corporate = true,
  statelist = [],
}: {
  is_corporate: boolean;
  statelist?: StateItem[];
}) {
  const account = useAccountStore((s) => s.account_dtls);
  const menu = useMenuStore((m) => m.corporate_menu);
  const unit_wise_menu = useMenuStore((m) => m.md_unit_wise_menu);
  const pathname = usePathname();
  const access_token = useAuthStore((m) => m.access_token);
  const loading = useAuthStore((m) => m.loading);
  const [active, setActive] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [headerHover, setHeaderHover] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const { unit_master } = useUnitTypeStore();
  const headerRef = useRef<HTMLDivElement | null>(null);
  const storedStateList = useStateFilterStore((s) => s.stateList);
  const setStateList = useStateFilterStore((s) => s.setStateList);
  const [filteredHospitals, setFilteredHospitals] = useState<any[]>([]);
  const [ambulances, setAmbulances] = useState<string[]>([]);

  const initialValues = { state: "", hospital: "" };

  const handleStateChange = (stateValue: string) => {
    const stateData = hospitalData.find((item) => item.state === stateValue);
    setFilteredHospitals(stateData ? stateData.hospitals : []);
    setAmbulances([]);
  };

  const handleHospitalChange = (hospitalName: string) => {
    const selectedHospital = filteredHospitals.find((h) => h.name === hospitalName);
    setAmbulances(selectedHospital ? selectedHospital.ambulances : []);
  };

  const isCategoryPage = !pathname.startsWith("/home");
  const isWhiteHeader = active !== null || scrolled || headerHover || isCategoryPage;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (statelist.length > 0) setStateList(statelist);
  }, [statelist, setStateList]);

  const finalStateList = statelist.length > 0 ? statelist : storedStateList;
  const headerHeight = headerRef.current?.getBoundingClientRect().height || 120;

  return (
    <>
      <header
        ref={headerRef}
        onMouseEnter={() => setHeaderHover(true)}
        onMouseLeave={() => setHeaderHover(false)}
        className={`fixed top-0 w-full z-[9999] flex flex-col transition-all duration-300 ease-in-out ${isWhiteHeader
            ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
            : "bg-transparent"
          }`}
      >
        {/* ================= TIER 1: UTILITY TOP BAR ================= */}
        <div
          className={`w-full relative z-20 transition-colors duration-300 ${isWhiteHeader ? "bg-white" : "bg-black/20"
            }`}
        >
          <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between gap-2 lg:gap-4 h-20">

            {/* 1. LOGO */}
            <Link href={"/home"} className="shrink-0">
              <img
                src="/logo.png"
                alt="Spandan Logo"
                className={`h-16 lg:h-20 w-auto transition-all duration-300 ${!isWhiteHeader ? "filter brightness-0 invert drop-shadow-md" : ""
                  }`}
              />
            </Link>

            {/* 2. DESKTOP SEARCH BAR */}
            <div
              className={`hidden lg:flex flex-1 max-w-xl items-center rounded-full border-[1.5px] p-1 transition-colors duration-300 ${isWhiteHeader
                  ? "border-primary/40 bg-white/50 hover:border-primary shadow-sm"
                  : "border-white/40 bg-white/10 backdrop-blur-md"
                }`}
            >
              {finalStateList.length > 0 && (
                <div className="shrink-0 w-36">
                  <StateDropdown
                    states={finalStateList}
                    isWhiteHeader={isWhiteHeader}
                    className="!border-none !shadow-none"
                  />
                </div>
              )}

              <div
                className={`w-[1.5px] h-6 mx-2 ${isWhiteHeader ? "bg-gray-300" : "bg-white/30"
                  }`}
              />

              <input
                type="text"
                placeholder="Search doctors, departments..."
                className={`flex-1 bg-transparent outline-none px-2 text-[13px] font-medium placeholder:font-normal ${isWhiteHeader
                    ? "text-gray-800 placeholder:text-gray-400"
                    : "text-white placeholder:text-gray-200"
                  }`}
              />

              <button className="w-10 h-6 rounded-full flex items-center justify-center bg-primary text-white hover:bg-[#031b4e] transition-colors shrink-0 shadow-sm">
                <IconSearch size={18} stroke={2.5} />
              </button>
            </div>

            {/* 3. RIGHT UTILITIES */}
            <div className="flex items-center gap-2 lg:gap-4 shrink-0">

              {/* MOBILE STATE DROPDOWN BUTTON (Visible only on mobile/tablet) */}
              {finalStateList.length > 0 && (
                <div className="lg:hidden shrink-0">
                  <StateDropdown
                    states={finalStateList}
                    isWhiteHeader={isWhiteHeader}
                    variant="icon"
                  />
                </div>
              )}

              {!isCategoryPage && (
                <button
                  onClick={() => setOpen(true)}
                  className={`hidden sm:flex items-center gap-2 h-10 px-5 rounded-full font-bold text-[13px] tracking-wide transition-all shadow-md hover:-translate-y-0.5 ${isWhiteHeader
                      ? "bg-[#e63946] text-white hover:bg-[#d62828]"
                      : "bg-white text-[#e63946]"
                    }`}
                >
                  <IconPhoneCall
                    size={18}
                    className={isWhiteHeader ? "text-white" : "text-[#e63946]"}
                  />
                  CALL US
                </button>
              )}

              {!loading && access_token ? (
                <AvatarDropdown
                  name={account?.name || ""}
                  mobile={account?.mobile}
                  image="/images/patient.png"
                />
              ) : (
                <Link
                  href={"/sign-in"}
                  className={`flex items-center justify-center h-9 sm:h-10 px-4 sm:px-6 rounded-full font-bold text-[12px] sm:text-[13px] tracking-wide shadow-md transition-all hover:-translate-y-0.5 ${isWhiteHeader
                      ? "bg-[#ffb703] text-[#031b4e] hover:bg-[#ff9e00]"
                      : "bg-white text-primary"
                    }`}
                >
                  <span className="flex sm:hidden items-center justify-center">
                    <IconUser size={20} />
                  </span>

                  {/* ===== DESKTOP SCREEN (Shows Text) ===== */}
                  <span className="hidden sm:inline">SIGN IN</span>
                </Link>
              )}

              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                className={`xl:hidden flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border ${isWhiteHeader
                    ? "bg-white border-gray-200 text-primary"
                    : "bg-white/10 border-white/30 text-white backdrop-blur-sm"
                  }`}
              >
                {mobileMenu ? <IconX size={20} /> : <IconMenu2 size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* ================= TIER 2: MAIN NAVIGATION BAR ================= */}
        <div
          className={`hidden xl:block w-full transition-colors duration-300 relative z-10 ${isWhiteHeader
              ? "bg-primary shadow-lg"
              : "bg-black/30 border-t border-white/10 backdrop-blur-sm"
            }`}
        >
          <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-[52px]">
            <div className="flex-1">
              <CorporateMenu
                menu={
                  is_corporate
                    ? menu?.sort((a, b) => a.menu_ord - b.menu_ord)
                    : unit_wise_menu?.sort((a, b) => a.menu_ord - b.menu_ord)
                }
                isWhiteHeader={false}
                headerHeight={headerHeight}
              />
            </div>

            {!isCategoryPage && (
              <Link
                href={"/appointment"}
                className={`flex items-center justify-center gap-2 h-9 px-6 rounded-full text-[12px] font-extrabold uppercase tracking-widest transition-all shadow-md hover:-translate-y-0.5 ${isWhiteHeader
                    ? "bg-white text-primary hover:bg-gray-100"
                    : "bg-white text-primary hover:bg-gray-200"
                  }`}
              >
                Book an Appointment
                <IconCalendarPlus size={16} />
              </Link>
            )}
          </div>
        </div>
      </header>

      <AmbulanceModal
        open={open}
        onClose={() => setOpen(false)}
        hospitalData={hospitalData}
        filteredHospitals={filteredHospitals}
        ambulances={ambulances}
        initialValues={initialValues}
        handleStateChange={handleStateChange}
        handleHospitalChange={handleHospitalChange}
      />

      <MobileDrawer
        email={unit_master?.email_id}
        phone_no={unit_master?.contact_no}
        menu={
          is_corporate
            ? menu?.sort((a, b) => a.menu_ord - b.menu_ord)
            : unit_wise_menu?.sort((a, b) => a.menu_ord - b.menu_ord)
        }
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
      />
    </>
  );
}