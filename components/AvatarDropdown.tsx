"use client";

import {
  IconChevronDown,
  IconUser,
  IconSettings,
  IconLogout,
} from "@tabler/icons-react";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useLogout } from "@/hooks/useLogout";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthStore } from "@/store/useAuthStore";
import { useAccountStore } from "@/store/useAccount";
export default function AvatarDropdown({
  name = "Dear Patient",
  mobile,
  image = "/images/doctor.jpg",
}: {
  name?: string;
  mobile?: number | undefined;
  image?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { mutate } = useLogout();
  const router = useRouter();
  const  setAccessToken  = useAuthStore(m => m.setToken);
  const  setAccount  = useAccountStore(m => m.setAccountDtls);

  // ✅ Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2"
      >
        <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white/30">
          <Image src={image} width={36} height={36} alt="avatar" />
        </div>

        <IconChevronDown
          size={16}
          className={`text-white transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* DROPDOWN */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-14 w-64 bg-white rounded-xl shadow-xl overflow-hidden z-[9999]"
          >
            {/* USER INFO */}
            <div className="px-4 py-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden">
                <Image src={image} width={44} height={44} alt="avatar" />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {name}
                </p>
                <p className="text-xs text-gray-500">
                  {mobile}
                </p>
              </div>
            </div>

            <DropdownItem
              icon={<IconUser size={18} />}
              label="Dashboard"
              href="/main/dashboard"
            />

            {/* <DropdownItem
              icon={<IconSettings size={18} />}
              label="Account Settings"
              href="/main/dashboard"
            /> */}

            <DropdownItem
              icon={<IconLogout size={18} />}
              label="Sign Out"
              danger
              onClick={() => {
                mutate(
                  {
                    api_name: "/api/logout",
                    payload: null,
                  },
                  {
                    onSuccess: () => {
                        setAccessToken(null);
                        setAccount(null);
                    },
                    onError: (error) => {
                      console.error(error);
                      toast.error("Something went wrong, Please try again later");
                    },
                  }
                );
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownItem({
  icon,
  label,
  href,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
  danger?: boolean;
  onClick?: () => void;
}) {
  if (danger) {
    return (
      <button
        onClick={onClick}
        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
      >
        {icon}
        {label}
      </button>
    );
  }

  return (
    <Link
      href={href || "#"}
      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
    >
      {icon}
      {label}
    </Link>
  );
}