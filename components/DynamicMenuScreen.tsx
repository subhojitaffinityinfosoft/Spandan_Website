"use client";

import { useUnitTypeStore } from "@/store/useUnitTypeStore";
import Link from "next/link";
import React from "react";
import { IconArrowRight, IconPhone } from "@tabler/icons-react";
import { encryptParam } from "@/lib/routeCrypto";
import { AllDepartment } from "@/types/unitDetails";
const DynamicMenuScreen = ({
  md_department,
  md_service,
  prefix_location="",
  unit_name="",
  unitId=""
}: any) => {
     const { unit_master } = useUnitTypeStore();

  // Build service URL: prefer current-page unit context (props), fall back to item.unitdetails
  const getServiceUrl = (item: any) => {
    if (unit_name && unitId) {
      // Stay within current location context
      return `${prefix_location}/${unit_name.replace(/^\//, "")}${unitId}/service/${item.name || item.service_name}/${encryptParam(item.id)}`;
    }
    // Corporate fallback: link to the service's own unit
    if (!item.unitdetails?.unit_id) return '#';
    return `${prefix_location}/${item.unitdetails?.unit_name?.replace("-", "").trim().replace(/\s+/g, "-").toLowerCase()}/${encryptParam(item?.unitdetails?.unit_id)}/service/${item.name || item.service_name}/${encryptParam(item.id)}`;
  };

  const getDepartmentUrl = (el: any) => {
    if (unit_name && unitId) {
      return `${prefix_location}/${unit_name.replace(/^\//, "")}${unitId}/department/${el.dep_name}/${encryptParam(el.id)}`;
    }
    if (!el.unitdetails?.unit_id) return '#';
    return `${prefix_location}/${el.unitdetails?.unit_name?.replace("-", "").trim().replace(/\s+/g, "-").toLowerCase()}/${encryptParam(el?.unitdetails?.unit_id)}/department/${el.dep_name}/${encryptParam(el.id)}`;
  };

  return (
    <div className="space-y-6">

      {/* Services — only show in location context (unit_name + unitId available) */}
      {unit_name && unitId && md_service && md_service?.length > 0 && <div className="bg-[#f2f4f7] rounded-2xl p-5">
        <h3 className="text-lg font-semibold text-[#1d3557] mb-4">
          Services
        </h3>

        <div className="max-h-[590px] overflow-y-auto pr-2 space-y-3 custom-scroll">
          {md_service?.map((item: any) => (
                <Link
                key={item.id}
                href={getServiceUrl(item)}
                className="relative block overflow-hidden group rounded-xl"
                >
                {/* 🔹 Sliding Background */}
                <span
                    className="
                    absolute inset-0 
                    bg-primary 
                    -translate-y-full 
                    group-hover:translate-y-0
                    transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                    z-0
                    "
                ></span>

                {/* 🔹 Content */}
                <div
                    className="
                    relative z-10 
                    flex items-center gap-3 
                    px-4 py-3 
                    bg-background 
                    transition-all duration-300
                    group-hover:bg-transparent
                    group-hover:text-background
                    "
                >
                    <span className="transition-colors duration-300 group-hover:text-background">
                    <IconArrowRight />
                    </span>

                    <span className="font-light text-sm">
                    {item.name || item.service_name}
                    </span>
                </div>
                </Link>
          ))}
        </div>
      </div>}

      {/* Departments — only show in location context (unit_name + unitId available) */}
      {unit_name && unitId && md_department && md_department.length > 0 && (
        <div className="bg-[#f2f4f7] rounded-2xl p-5">
          <h3 className="text-lg font-semibold text-[#1d3557] mb-4">
            Departments
          </h3>

          <div className="flex flex-wrap gap-2">
           {md_department.map((el: AllDepartment) => (
                    <Link
                        key={el.id}
                         href={getDepartmentUrl(el)}
                        className="relative overflow-hidden group rounded-full"
                    >
                        {/* 🔹 Sliding Background */}
                        <span
                        className="
                            absolute inset-0 
                            bg-primary 
                            -translate-y-full 
                            group-hover:translate-y-0
                            transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                            z-0
                        "
                        ></span>

                        {/* 🔹 Content */}
                        <span
                        className="
                            relative z-10 
                            block
                            px-4 py-2 
                            rounded-full 
                            border border-foreground/10
                            text-sm text-[#1d3557]
                            
                            transition-all duration-300
                            group-hover:bg-transparent
                            group-hover:text-background
                        "
                        >
                        {el.dep_name}
                        </span>
                    </Link>
                    ))}
          </div>
        </div>
      )}

      {/* Help Section */}
      {unit_master && (
        <div className="bg-orange-100 rounded-2xl p-5 text-center">
          <h3 className="text-2xl font-medium text-gray-700 mb-3">
            Need Help? Call Us
          </h3>

          <div className="flex justify-center mb-3">
            <span className="bg-primary p-6 rounded-full shadow">
              <IconPhone color="var(--background)" size={35}/>
            </span>
          </div>

          <a
            href={`tel:${unit_master.contact_no}`}
            className="text-2xl font-medium text-[#1d3557]"
          >
            {unit_master.contact_no}
          </a>
        </div>
      )}
    </div>
  );
};

export default DynamicMenuScreen;