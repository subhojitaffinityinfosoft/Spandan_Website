"use client";

import {
  IconLayoutDashboard,
  IconCalendarEvent,
  IconUsers,
  IconSettings,
  IconLogout,
  IconX,
  IconHome,
} from "@tabler/icons-react";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLogout } from "@/hooks/useLogout";
import { toast } from "sonner";
import { useRouter, usePathname } from "next/navigation";
import { useAccountStore } from "@/store/useAccount";

const menus = [
  { name: "Dashboard", icon: IconLayoutDashboard, path: "/main/dashboard" },
  // { name: "Appointments", icon: IconCalendarEvent, path: "/main/dashboard/appointments" },
  // { name: "Patients", icon: IconUsers, path: "/main/dashboard/patients" },
  // { name: "Settings", icon: IconSettings, path: "/main/dashboard/settings" },
];

export default function Sidebar({
  open,
  setOpen,
  collapsed,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  collapsed: boolean;
}) {
  const { mutate } = useLogout();
  const router = useRouter();
  const pathname = usePathname();
  const account = useAccountStore(s => s.account_dtls)
  return (
    <>
      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`
        fixed top-0 left-0 z-50 h-screen
        ${collapsed ? "w-20" : "w-64"}
        bg-primary/85 backdrop-blur-xl
        border-r border-background/10
        transition-all duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
        flex flex-col
      `}
      >
        {/* LOGO */}
        <div className="h-16 flex items-center px-4 border-b border-background/10">
          <div
            className={`flex items-center gap-3 ${
              collapsed ? "justify-center w-full" : ""
            }`}
          > <Link href={'/home'}>
              <Image src="/logo.png" width={32} height={32} alt="logo" />
            </Link>
            {!collapsed && (
              <span className="text-background font-semibold text-lg">
                HMS Portal
              </span>
            )}
          </div>

          {/* MOBILE CLOSE */}
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden text-background ml-auto"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-3 py-6 space-y-2">
          {menus.map((menu) => {
            const Icon = menu.icon;

            // ✅ Active route detection
            const isActive = pathname.startsWith(menu.path);

            return (
              <div key={menu.name} className="relative group">
                <Link href={menu.path}>
                  <motion.div
                    whileHover={{ x: collapsed ? 0 : 4 }}
                    className={`
                      relative flex items-center
                      ${collapsed ? "justify-center" : "gap-3"}
                      w-full px-3 py-3 rounded-lg text-sm
                      transition
                      ${
                        isActive
                          ? "bg-background text-primary"
                          : "text-background/80 hover:bg-background/10"
                      }
                    `}
                  >
                    {/* ACTIVE INDICATOR */}
                    {isActive && (
                      <motion.div
                        layoutId="sidebarActive"
                        className="absolute left-0 top-2 bottom-2 w-1 bg-tertiary rounded-r"
                      />
                    )}

                    <Icon size={20} />
                    {!collapsed && <span>{menu.name}</span>}
                  </motion.div>
                </Link>

                {/* TOOLTIP (collapsed mode) */}
                {collapsed && (
                  <div
                    className="
                    absolute left-full ml-3 top-1/2 -translate-y-1/2
                    px-3 py-1.5
                    bg-black text-white text-xs rounded
                    opacity-0 group-hover:opacity-100
                    transition pointer-events-none
                    whitespace-nowrap
                  "
                  >
                    {menu.name}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* USER */}
        <div className="border-t border-background/10 p-4">
          {account && <div
            className={`flex items-center ${
              collapsed ? "justify-center" : "gap-3"
            } mb-3`}
          >
            <div className="w-9 h-9 rounded-full overflow-hidden">
              <Image
                src="/images/patient.png"
                width={36}
                height={36}
                alt="avatar"
              />
            </div>

           
            {!collapsed && (
              <div>
                <p className="text-background text-sm font-medium">
                  {account?.name}
                </p>
                <p className="text-background/60 text-xs">
                  {account?.mobile}
                </p>
              </div>
            )}
          </div>}
              
           <Link
              title="Go to home"
              href={'/home'}
              className={`flex my-2 items-center gap-2 text-background/70 hover:text-red-300 text-sm ${collapsed && 'ml-3'}`}
            >
              <IconHome size={18} />
                {!collapsed && 'Go to home'}
            </Link>


          {!collapsed && (
            <button
              onClick={() => {
                mutate(
                  {
                    api_name: "/api/logout",
                    payload: null,
                  },
                  {
                    onSuccess: () => {
                      router.push("/sign-in");
                    },
                    onError: (error) => {
                      console.error("Error:", error);
                      toast.error("Something went wrong, Please try again later");
                    },
                  }
                );
              }}
              className="flex items-center gap-2 text-background/70 hover:text-red-300 text-sm"
            >
              <IconLogout size={18} />
              Logout
            </button>
          )}
        </div>
      </aside>
    </>
  );
}