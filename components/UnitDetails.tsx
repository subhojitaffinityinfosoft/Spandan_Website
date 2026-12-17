import Image from "next/image";
import { IconArrowRight, IconCalendar, IconNavigation, IconNavigationFilled } from "@tabler/icons-react";
import moment from "moment";
import Link from "next/link";
import { encryptParam } from "@/lib/routeCrypto";

export default function UnitDetailsCard({ item, isAvailable = true, activeStateName = "All" }: any) {
    const encryptedId = encryptParam(item?.id?.toString());
    const basePath =
        item.id === 5 ? "hospital" :
            item.id === 6 ? "diagnostic" :
                item.id === 7 ? "ppp" :
                    "category"; // Fallback just in case
         
    const detailUrl = `/${basePath}/${item.type?.trim().replace(/\s+/g, "-").toLowerCase()}/${encryptedId}`;                
                    
    return (
        // <div className={`group rounded-3xl p-5 overflow-hidden transition-all duration-500 ${
        //     !isAvailable 
        //         ? "opacity-60 grayscale pointer-events-none cursor-not-allowed bg-gray-100/80" 
        //         : "bg-background hover:shadow-xl hover:-translate-y-2"
        // }`}>
        <Link
            href={detailUrl}
            aria-disabled={!isAvailable}
            tabIndex={!isAvailable ? -1 : undefined}
            className={`block group rounded-3xl p-5 overflow-hidden transition-all duration-500 ${!isAvailable
                    ? "opacity-60 grayscale pointer-events-none cursor-not-allowed bg-gray-100/80"
                    : "bg-background hover:shadow-xl hover:-translate-y-2"
                }`}
        >
            {/* ================= IMAGE ================= */}
            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl">

                <Image
                    src={item.fileUrl}
                    alt={item.type}
                    fill
                    sizes="(max-width: 640px) 100vw,
                    (max-width: 1024px) 50vw,
                    (max-width: 1280px) 33vw,
                    25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* 📅 Calendar */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full flex items-center gap-2 text-xs z-30">
                    <div className="flex justify-center items-center p-2 rounded-full bg-background/90">
                        <IconCalendar size={18} color="var(--primary)" />
                    </div>
                    <span className="p-2 rounded-full text-primary bg-background/90">{moment(item.updated_at).format('DD MMM YYYY') || moment().format('DD MMM YYYY')}</span>
                </div>

                {/* 🔵 LEFT HALF (comes from TOP) */}
                <div className="
          absolute top-0 left-0 w-1/2 h-full z-10
                   bg-[#031b4eb3]
          -translate-y-full group-hover:translate-y-0
          transition-transform duration-700 ease-in-out
        "></div>

                {/* 🟣 RIGHT HALF (comes from BOTTOM) */}
                <div className="
          absolute bottom-0 right-0 w-1/2 h-full z-10
          bg-[#031b4eb3]
          translate-y-full group-hover:translate-y-0
          transition-transform duration-700 ease-in-out
        "></div>

                {/* CENTER BUTTON */}
                <div className="
            absolute inset-0 flex items-center justify-center
            opacity-0 scale-50
            group-hover:opacity-100 group-hover:scale-100
            transition-all duration-500 delay-200
            z-20
            ">
                    <button className="
                    w-14 h-14 rounded-full bg-background 
                    flex items-center justify-center 
                    shadow-lg
                    transition-transform duration-300
                    hover:scale-110 active:scale-95
                    ">
                        <span className="flex items-center justify-center">
                            <IconNavigationFilled
                                color="var(--primary)"
                                size={20}
                                className="rotate-45 translate-x-[1px] -translate-y-[1px]"
                            />
                        </span>
                    </button>
                </div>

            </div>

            {/* ================= CONTENT ================= */}
            <div className="mt-6 space-y-3">

                <h3 className="text-xl font-semibold text-gray-800 flex flex-col gap-1">
                    {item.type}
                    {!isAvailable && (
                        <span className="text-[11px] uppercase tracking-widest text-red-500 font-bold">
                            Not available in {activeStateName}
                        </span>
                    )}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                    {item.description}
                </p>

                <Link
                    href={detailUrl}
                    // href={`/${basePath}/${item.type?.trim().replace(/\s+/g, "-").toLowerCase()}/${encryptedId}`}
                    className="relative overflow-hidden inline-flex items-center gap-3 border border-foreground/30 rounded-full px-6 py-3 text-sm group/btn"
                >

                    {/* Top-left color */}
                    <span
                        className="
                        absolute top-0 left-0 w-full h-full
                        bg-primary
                        -translate-x-full -translate-y-full
                        group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>

                    {/* Bottom-right color */}
                    <span
                        className="
                        absolute bottom-0 right-0 w-full h-full
                        bg-primary
                        translate-x-full translate-y-full
                        group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>

                    <span className="relative z-10 flex items-center gap-2 group-hover/btn:text-background transition-colors duration-300">
                        Explore More 
                        <IconArrowRight size={16} />
                    </span>

                </Link>

            </div>

        {/* </div> */}
        </Link>
    );
}