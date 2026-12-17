"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconChevronDown,
  IconMail,
  IconPhone,
  IconX,
} from "@tabler/icons-react";
import { useRef, useState } from "react";
import Image from "next/image";
import { encryptParam } from "@/lib/routeCrypto";
import { useParams, usePathname } from "next/navigation";

export default function MobileDrawer({ menu, mobileMenu, setMobileMenu,email,phone_no }: any) {



  const pathname = usePathname();
    const params = useParams();
  
    const unitName = params?.unit_name as string | undefined;
    const unitId = params?.unit_id as string | undefined;
  
const firstSegment = pathname.split('/')[1];
  const validDynamicRoutes = ["spandan-hospital", "spandan-diagnostic", "spandan-ppp"];
  
  const baseRoute = validDynamicRoutes.includes(firstSegment) 
    ? firstSegment 
    : undefined;
  
    const [active, setActive] = useState<number | null>(null);
    const [dropdownPos, setDropdownPos] = useState({ left: 0 });
  
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setOpenIndex(openIndex === id ? null : id);
  };

    const format = (val: string) =>
    val
      ?.toLowerCase()
      .replace(/&/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");


   // 🔥 UNIVERSAL MENU PATH
  const getMenuPath = (menuName: string, menuId?: number) => {
    // ✅ Home
    if (menuName.toLowerCase() === "home") {
      return "/home";
    }
    
    const encrypted_menu_id = encryptParam(menuId)
    // ✅ Dynamic routes (location/category)
    if (baseRoute && unitName && unitId) {
      // Main page
      if (!menuId) {
        return `/${baseRoute}/${format(unitName)}/${unitId}`;
      }

      // Submenu page
      return `/${baseRoute}/${format(unitName)}/${unitId}/menu/${format(
        menuName
      )}/${encrypted_menu_id}`;
    }

    // ✅ Corporate fallback
    return `/${format(menuName)}/${encrypted_menu_id}`;
  };


  return (
    <AnimatePresence>
      {mobileMenu && (
        <>
          {/* 🔲 Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenu(false)}
            className="fixed inset-0 bg-black z-[9998]"
          />

          {/* 📱 Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, info) => {
              if (info.offset.x > 100) {
                setMobileMenu(false); // swipe to close
              }
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 w-[300px] h-screen bg-[#0b2a5b] text-white z-[9999] flex flex-col"
          >
            {/* 🔝 Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                {/* <Image src="/logo.png" alt="logo" width={30} height={30} /> */}
                 <Image
                    src="/logo.png"
                    alt="logo"
                    width={60}
                    height={60} className="filter brightness-0 invert"
                />
                {/* <span className="font-semibold text-lg">Careon</span> */}
              </div>

              <button onClick={() => setMobileMenu(false)}>
                <IconX size={22} />
              </button>
            </div>

            {/* 📋 Menu */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: {},
                    visible: {
                    transition: { staggerChildren: 0.05 },
                    },
                }}
                className="flex-1 overflow-y-auto mt-4"
                >
              {menu.map((item: any) => {
                const hasSub = item.dashsubmenu?.length > 0;
                const isOpen = openIndex === item.id;

                return (
                  <motion.div
                    key={item.id}
                    variants={{
                      hidden: { opacity: 0, x: 30 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    {/* Parent Item */}
                    <Link href={hasSub ? "" : getMenuPath(item.caption,item.id)}
                      className="flex items-center justify-between px-5 py-2 border-b border-white/10 text-sm cursor-pointer hover:bg-white/10 transition"
                      onClick={() =>
                        hasSub
                          ? toggleAccordion(item.id)
                          : setMobileMenu(false)
                      }
                    >
                      <span>{item.caption}</span>

                      {hasSub && (
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="bg-primary p-2 rounded-md"
                        >
                          <IconChevronDown size={16} />
                        </motion.div>
                      )}
                    </Link>

                    {/* 🔽 Submenu */}
                    <AnimatePresence>
                      {hasSub && isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden bg-white/5"
                        >
                          {item.dashsubmenu.map((sub: any) => (
                            <Link
                              key={sub.id}
                              href={getMenuPath(sub.caption || '',sub?.id)}
                              onClick={() => setMobileMenu(false)}
                              className="block px-8 py-3 text-sm border-b border-white/5 hover:bg-white/10 transition"
                            >
                              {sub.caption}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* 📞 Footer */}
            <div className="mt-auto px-5 py-6 border-t border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <IconMail color="var(--background)"/>
                </div>
                <span className="text-sm">{email}</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <IconPhone color="var(--background)"/>
                </div>
                <span className="text-sm">{phone_no}</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}