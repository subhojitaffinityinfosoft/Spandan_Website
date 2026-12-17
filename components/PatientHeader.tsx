// "use client";

// import {
//   IconCalendarPlus,
//   IconBell,
//   IconLayoutDashboard,
//   IconCalendarEvent,
//   IconUsers,
//   IconChevronDown,
// } from "@tabler/icons-react";

// import { motion } from "framer-motion";
// import Image from "next/image";
// import { useState } from "react";

// export default function PatientHeader() {
//   const [open, setOpen] = useState(false);

//   const menus = [
//     {
//       name: "Dashboard",
//       icon: IconLayoutDashboard,
//     },
//     {
//       name: "Appointments",
//       icon: IconCalendarEvent,
//     },
//     {
//       name: "Patients",
//       icon: IconUsers,
//     },
//   ];

//   return (
//     <header className="sticky top-0 z-50 backdrop-blur-xl bg-primary/90 border-b border-background/10">

//       <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

//         {/* LEFT SIDE */}
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           className="flex items-center gap-8"
//         >

//           {/* LOGO */}
//           <div className="flex items-center gap-3">
//             <Image
//               src="/logo.png"
//               width={36}
//               height={36}
//               alt="logo"
//             />

//             <span className="text-background font-semibold text-lg">
//               HMS Portal
//             </span>
//           </div>

//           {/* NAVIGATION */}
//           <nav className="hidden md:flex items-center gap-6">

//             {menus.map((menu, index) => {
//               const Icon = menu.icon;

//               return (
//                 <button
//                   key={index}
//                   className="flex items-center gap-2 text-background/80 hover:text-background transition"
//                 >
//                   <Icon size={18} />
//                   {menu.name}
//                 </button>
//               );
//             })}

//           </nav>
//         </motion.div>

//         {/* RIGHT SIDE */}
//         <motion.div
//           initial={{ opacity: 0, x: 20 }}
//           animate={{ opacity: 1, x: 0 }}
//           className="flex items-center gap-5"
//         >

//           {/* NEW APPOINTMENT */}
//           <button
//             className="
//             flex items-center gap-2
//             bg-background text-primary
//             px-4 py-2 rounded-full
//             text-sm font-medium
//             hover:scale-105 transition
//             "
//           >
//             <IconCalendarPlus size={18} />
//             New Appointment
//           </button>

//           {/* NOTIFICATION */}
//           <button className="relative text-background hover:text-background">

//             <IconBell size={20} />

//             <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>

//           </button>

//           {/* USER */}
//           <div
//             onClick={() => setOpen(!open)}
//             className="relative flex items-center gap-2 cursor-pointer"
//           >

//             <Image
//               src="/images/doctor.jpg"
//               width={36}
//               height={36}
//               alt="avatar"
//               className="rounded-full"
//             />

//             <IconChevronDown
//               size={16}
//               className={`text-background transition ${
//                 open ? "rotate-180" : ""
//               }`}
//             />

//             {/* DROPDOWN */}
//             {open && (
//               <motion.div
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="
//                 absolute right-0 top-12
//                 w-44
//                 bg-background
//                 text-gray-700
//                 rounded-xl
//                 shadow-xl
//                 overflow-hidden
//                 "
//               >

//                 <button className="w-full px-4 py-2 text-left hover:bg-gray-100">
//                   Profile
//                 </button>

//                 <button className="w-full px-4 py-2 text-left hover:bg-gray-100">
//                   Settings
//                 </button>

//                 <button className="w-full px-4 py-2 text-left hover:bg-gray-100 text-red-500">
//                   Logout
//                 </button>

//               </motion.div>
//             )}
//           </div>

//         </motion.div>
//       </div>
//     </header>
//   );
// }
"use client";

import {
  IconBell,
  IconMenu2,
  IconChevronDown,
  IconUser,
  IconSettings,
  IconLogout,
  IconChevronRight,
} from "@tabler/icons-react";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useLogout } from "@/hooks/useLogout";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAccountStore } from "@/store/useAccount";
import { useAuthStore } from "@/store/useAuthStore";

export default function PatientHeader({
  setSidebar,
  collapsed,
  setCollapsed,
}: {
  setSidebar: (v: boolean) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const account = useAccountStore(s => s.account_dtls)
  // outside click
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
    <header className="sticky top-0 z-40 bg-primary/90 backdrop-blur-xl ">

      <div className="px-6 h-16 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-4">

          {/* MOBILE MENU */}
          <button
            onClick={() => setSidebar(true)}
            className="lg:hidden text-white"
          >
            <IconMenu2 size={22} />
          </button>

          {/* COLLAPSE DESKTOP */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:block text-white"
          >
            <IconMenu2 size={20} />
          </button>

          {/* TITLE */}
          {/* <div>

            <h1 className="text-white font-semibold text-lg">
              Dashboard
            </h1>

            <div className="flex items-center text-white/60 text-sm gap-1">

              <span>Home</span>

              <IconChevronRight size={14} />

              <span className="text-white">
                Dashboard
              </span>

            </div>

          </div> */}

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4 relative" ref={ref}>

          {/* NOTIFICATION */}
          <button className="relative w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-lg text-white">

            <IconBell size={20} />

            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />

          </button>

          {/* USER BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2"
          >

            <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white/30">

              <Image
                src="/images/patient.png"
                width={36}
                height={36}
                alt="avatar"
                className="object-cover"
              />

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
                className="absolute right-0 top-14 w-64 bg-white rounded-xl shadow-xl overflow-hidden"
              >

                {/* USER */}
                <div className="px-4 py-4 flex items-center gap-3 ">

                  <div className="w-11 h-11 rounded-full overflow-hidden">

                    <Image
                      src="/images/patient.png"
                      width={44}
                      height={44}
                      alt="avatar"
                    />

                  </div>

                  <div>

                    <p className="text-sm font-semibold text-gray-900">
                      {account?.name}
                    </p>

                    <p className="text-xs text-gray-500">
                     {account?.mobile}
                    </p>

                  </div>

                </div>

                <DropdownItem
                  href="/main/profile"
                icon={<IconUser size={18} />} label="My Profile" />

                {/* <DropdownItem
                  icon={<IconSettings size={18} />}
                  label="Account Settings"
                /> */}

                <div className="">

                  <DropdownItem

                    icon={<IconLogout size={18} />}
                    label="Sign Out"
                    danger
                  />

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>
    </header>
  );
}

function DropdownItem({
  icon,
  label,
  danger,
  href='/main/dashboard'
}: {
  icon: React.ReactNode;
  label: string;
  danger?: boolean;
  href?:string
}) {
  const {mutate} = useLogout();
  const router = useRouter();   
  const setAccount = useAccountStore(s => s.setAccountDtls);
  const setAccessToken = useAuthStore(s => s.setToken);
  return (
    danger ?  <button 
    onClick={()=>{
         mutate(
            {
            api_name: "/api/logout",
            payload: null,
            },
            {
            onSuccess: (response) => {
               setAccessToken(null);
               setAccount(null);
                router.push('/sign-in');
            },
            onError: (error) => {
                console.error("Error:", error);
                toast.error("Something went wrong, Please try again later");
            },
            }
        );
    }}
    className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm transition text-red-600 hover:bg-red-50`}>
      {icon}
      {label}
    </button> : 
    <Link href={href}
      className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm transition text-gray-700 hover:bg-gray-50`}
    >
      {icon}
      {label}
    </Link>
  );
}