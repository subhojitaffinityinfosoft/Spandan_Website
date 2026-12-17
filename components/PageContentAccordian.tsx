"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import HtmlRenderer from "./HtmlRenderer";

interface Props {
  data: PageContentArr[];
}

export interface PageContentArr {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  docUrl: string;
  mimage?: string;
  doc: string;
  content: string;
  is_active: string;
  created_by: number;
  updated_by: number;
  created_at: string;
  updated_at: string;
  menu_master_id: number;
}

export default function ManagementAccordion({ data }: Props) {
  const [active, setActive] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActive(active === index ? null : index);
  };

  return (
    <div className="space-y-0 divide-y divide-dashed divide-primary/20 rounded-sm">
      {data.map((item, index) => (
        <div key={item.id}>
          {/* Accordion Header */}
          <button
            onClick={() => toggle(index)}
            className={`group w-full cursor-pointer px-6 py-4 text-left transition hover:bg-[#def0f2] ${
              active === index ? "bg-[#def0f2]" : "bg-background"
            }`}
          >
            <div
              className={`transition-transform duration-300 group-hover:translate-x-2 ${
                active === index ? "translate-x-2" : ""
              }`}
            >
              <div className="flex flex-col">
                <span className="text-sm font-medium text-primary">
                  {item.title}
                </span>

                <span className="text-xs text-primary/70">
                  {item.description}
                </span>
              </div>
            </div>
          </button>

          {/* Accordion Body */}
          <div
            className={`grid transition-all duration-500 ease-in-out ${
              active === index
                ? "grid-rows-[1fr]"
                : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <motion.div
                initial={false}
                animate={{
                  opacity: active === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="bg-primary/5"
              >
                <div className="p-6">
  <div className="rounded-xl bg-transparent p-6  ">
    
    {/* Title & Description */}
    <div className="mb-6 border-b border-primary/10 pb-4">
      <h3 className="text-2xl font-semibold text-primary">
        {item.title}
      </h3>

      {item.description && (
        <p className="mt-1 text-sm text-primary/70">
          {item.description}
        </p>
      )}
    </div>

    {/* Content with Image */}
    <div className="text-primary leading-8">
      <div className="float-left mr-6 mb-4">
        <div className="relative w-[140px] h-[180px] sm:w-[180px] sm:h-[220px] overflow-hidden rounded-xl border border-primary/10 shadow-md">
          <Image
            src={item.imageUrl || "/images/dummy-doctor.jpg"}
            alt={item.title}
            fill
            className="object-cover"
            sizes="(max-width:640px) 140px, 180px"
          />
        </div>
      </div>

      <HtmlRenderer htmlContent={item.content} />

      <div className="clear-both" />
    </div>

  </div>
</div>
              </motion.div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}