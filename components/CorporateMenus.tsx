"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { IconChevronDown } from "@tabler/icons-react";
import { useState, useRef } from "react";
import { usePathname, useParams } from "next/navigation";
import { encryptParam } from "@/lib/routeCrypto";

type Props = {
  menu: any[];
  isWhiteHeader: boolean;
  headerHeight: number;
};

export default function CorporateMenu({
  menu,
  isWhiteHeader,
  headerHeight,
}: Props) {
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

  // 🔹 Format helper
  const format = (val: string) =>
    val
      ?.toLowerCase()
      .replace(/&/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  // 🔥 UNIVERSAL MENU PATH
  const getMenuPath = (menuName: string, menuId?: number) => {
    // ✅ Home
    // console.log("HHEHEADE")
    // console.log(menuId);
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
      return `/${baseRoute}/${format(unitName)}/${unitId}/menu/${format(menuName)}/${encrypted_menu_id}`;
    }

    // ✅ Corporate fallback
    return `/${format(menuName)}/${encrypted_menu_id}`;
  };

  // 🔹 Hover handlers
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

  // 🔥 Active menu detection
  //   const isMenuActive = (menuName: string, menuId?: number) => {
  //     const path = getMenuPath(menuName, menuId);
  //     return pathname === path || pathname.startsWith(path + "/");
  //   };

  const isMenuActive = (menuName: string, menuId?: number) => {
    const currentPath = pathname.split("?")[0]; // remove query

    const path = getMenuPath(menuName, menuId);

    // ✅ EXACT match for submenu
    if (menuId) {
      return currentPath === path;
    }

    // ✅ MAIN MENU active ONLY when:
    // - exact base page
    // - OR current route belongs to THIS menu
    if (baseRoute && unitName && unitId) {
      const basePath = `/${baseRoute}/${format(unitName)}/${unitId}`;

      // exact base page
      if (currentPath === basePath) return true;

      // match only if THIS menu is in URL
      return currentPath.includes(`/${format(menuName)}/`);
    }

    return currentPath === path;
  };
  return (
    <nav className="hidden xl:flex items-center justify-center w-full gap-6 text-sm font-medium relative">
      {menu.map((item) => {
        const hasSub = item.dashsubmenu?.length > 0;

        return (
          <div
            key={item.id}
            className="relative"
            onMouseEnter={(e) => handleEnter(e, item.id)}
            onMouseLeave={handleLeave}
          >
            {/* 🔹 MAIN MENU */}
            <Link
              href={
                hasSub
                  ? "#"
                  : getMenuPath(item.caption, item?.id)
              }
              className={`relative flex items-center py-2 text-xs font-medium transition ${!isWhiteHeader
                  ? "text-white hover:text-[#ffb703] "
                  : "text-gray-800 hover:text-primary"
                }`}
            >
              {item.caption.toUpperCase()}
              {hasSub && <IconChevronDown size={16} />}

              {/* 🔥 ACTIVE UNDERLINE */}
              <span
                className={`absolute left-0 bottom-0 h-[2px] bg-primary transition-all duration-300 ${active === item.id ? "w-full" : "w-0"
                  }`}
              />
            </Link>

            {/* 🔹 DROPDOWN */}
            <AnimatePresence>
              {active === item.id && hasSub && (
                <motion.div
                  onMouseEnter={() => {
                    if (timeoutRef.current)
                      clearTimeout(timeoutRef.current);
                  }}
                  onMouseLeave={handleLeave}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="fixed w-max bg-background text-foreground shadow-lg rounded-b-lg border border-secondary z-[9999]"
                  style={{
                    top: headerHeight,
                    left: dropdownPos.left,
                  }}
                >
                  {item.dashsubmenu?.sort((a: any, b: any) => a.menu_ord - b.menu_ord).map((sub: any, index: number) => (
                    <Link
                      key={sub.id}
                      href={getMenuPath(sub.caption || "", sub?.id)}
                      className={`block px-4 py-2 text-sm hover:bg-primary hover:text-background ${index !== item.dashsubmenu.length - 1
                          ? "border-b border-secondary"
                          : ""
                        }`}
                    >
                      {sub.caption}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}