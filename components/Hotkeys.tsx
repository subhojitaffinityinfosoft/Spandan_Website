"use client";

import {
  IconTruck,
  IconCalendarEvent,
  IconMedicalCross,
  IconClipboardList,
  IconSearch,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AmbulanceModal from "./AmbulanceModal";
import { hospitalData } from "@/data/hospitalData";
import { useState } from "react";

const hotKeys = [
  { icon: "/images/ambulance.gif", target:"",label: "Ambulance", color: "bg-[#fbe8b7]",href:"/home" },
  { icon: "/images/appointments.gif", target:"",label: "Book Appointment", color: "bg-[#dae8fa]",href:"/appointment" },
  { icon: "/images/hostpital_Diagnostics.gif", target:"",label: "Emergency", color: "bg-[#d5f5e3]",href:"/home" },
  { icon: "/images/test_reports.gif", target:"_blank",label: "Reports", color: "bg-[#d2f1fa]",href:"https://report.spandanerp.com/" },
  { icon: "/images/search.gif", target:"",label: "Find Doctor", color: "bg-[#def4fa]",href:"/appointment" },
];

export default function HotKeys() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

   const [filteredHospitals, setFilteredHospitals] = useState<any[]>([]);
  const [ambulances, setAmbulances] = useState<string[]>([]);
  const initialValues = {
      state: "",
      hospital: "",
  };


  const handleStateChange = (stateValue: string) => {
      const stateData = hospitalData.find(
      (item) => item.state === stateValue
      );

      setFilteredHospitals(stateData ? stateData.hospitals : []);
      setAmbulances([]);
  };

  const handleHospitalChange = (hospitalName: string) => {
      const selectedHospital = filteredHospitals.find(
      (h) => h.name === hospitalName
      );

      setAmbulances(selectedHospital ? selectedHospital.ambulances : []);
  };
  if (pathname === "/home") return null;

  return (
    <>
       <div className="hidden md:block fixed right-0 top-1/2 -translate-y-1/2 z-50">
      <div className="flex flex-col items-end gap-3">
        {hotKeys.map((item, index) => {
        //   const Icon = item.icon;

          return (
           item.label == 'Ambulance' ? <>
            <button onClick={()=> setOpen(true)}
              key={index}
              className={`${item.color} group flex items-center h-[45px] rounded-l-full  overflow-hidden cursor-pointer transition-all duration-300`}
            >
              <div className="w-[50px] h-[50px] ps-2 flex items-center justify-center shrink-0">
                <Image alt={item.label}
                    src={item.icon}
                    height={30} unoptimized
                    width={30}
                    className="object-contain"
                />
              </div>
              <span
                className="
                max-w-0
                opacity-0
                group-hover:max-w-[180px]
                group-hover:opacity-100
                whitespace-nowrap
                transition-all
                duration-300
                text-[#243c7a]
                font-light
                text-sm
                 group-hover:pr-5
              "
              >
                {item.label}
              </span>
            </button>
           </> : <Link href={item.href} target={item?.target}
              key={index}
              className={`${item.color} group flex items-center h-[45px] rounded-l-full  overflow-hidden cursor-pointer transition-all duration-300`}
            >
              <div className="w-[50px] h-[50px] ps-2 flex items-center justify-center shrink-0">
                <Image alt={item.label}
                    src={item.icon}
                    height={30} unoptimized
                    width={30}
                    className="object-contain"
                />
              </div>
              <span
                className="
                max-w-0
                opacity-0
                group-hover:max-w-[180px]
                group-hover:opacity-100
                whitespace-nowrap
                transition-all
                duration-300
                text-[#243c7a]
                font-light
                text-sm
                 group-hover:pr-5
              "
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
      
      </div>
    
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
    </>
   
  );
}