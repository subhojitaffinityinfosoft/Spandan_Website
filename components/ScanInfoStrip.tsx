"use client";

import { motion } from "framer-motion";
// import {
//   IconClock,
//   IconCurrencyRupee,
//   IconFileDescription,
//   IconScan,
//   IconShieldCheck,
// } from "@tabler/icons-react";

import {
  IconClock,
  IconFileDescription,
  IconScan,
  IconShieldCheck,
} from "@tabler/icons-react";

type ScanInfoItem = {
  label: string;
  value: string;
  icon: React.ElementType;
  variant?: "primary" | "success" | "warning";
};

type ScanInfoStripProps = {
  items?: ScanInfoItem[];
  className?: string;
};

/* =========================================================
   DEFAULT ITEMS
========================================================= */

const defaultItems: ScanInfoItem[] = [
  {
    label: "Scan Type",
    value: "Basic Imaging",
    icon: IconScan,
    variant: "primary",
  },
  {
    label: "Duration",
    value: "5–10 Minutes",
    icon: IconClock,
    variant: "primary",
  },
  {
    label: "Report TAT",
    value: "6 Hours",
    icon: IconFileDescription,
    variant: "primary",
  },
  // {
  //   label: "Price",
  //   value: "₹275",
  //   icon: IconCurrencyRupee,
  //   variant: "warning",
  // },
  {
    label: "Radiation Risk",
    value: "Low",
    icon: IconShieldCheck,
    variant: "success",
  },
];

/* =========================================================
   VARIANT STYLES
========================================================= */

const variantStyles = {
  primary: {
    icon: "bg-[#0B2A5B]/[0.07] text-[#0B2A5B]",
    dot: "bg-[#0B2A5B]",
    accent: "group-hover:border-[#0B2A5B]/20",
  },

  success: {
    icon: "bg-[#3E7C74]/[0.09] text-[#3E7C74]",
    dot: "bg-[#3E7C74]",
    accent: "group-hover:border-[#3E7C74]/20",
  },

  warning: {
    icon: "bg-amber-50 text-amber-600",
    dot: "bg-amber-500",
    accent: "group-hover:border-amber-200",
  },
};

/* =========================================================
   COMPONENT
========================================================= */

export default function ScanInfoStrip({
  items = defaultItems,
  className = "",
}: ScanInfoStripProps) {
  return (
    <div
      className={`
        relative
        z-30
        mx-auto
        w-full
        max-w-6xl
        px-4
        sm:px-6
        lg:px-8
        ${className}
      `}
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 14,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          overflow-hidden
          rounded-2xl
          border
          border-slate-200/80
          bg-white
          shadow-[0_10px_35px_rgba(15,23,42,0.08)]
        "
      >
        {/* ===================================================
            GRID
        =================================================== */}

        <div
          className="
            grid
            grid-cols-2

            divide-x
            divide-y
            divide-slate-100

            lg:grid-cols-3

            xl:grid-cols-4
            xl:divide-y-0
          "
        >
          {items.map((item, index) => {
            const Icon = item.icon;

            const styles =
              variantStyles[item.variant ?? "primary"];

            /*
             * On mobile:
             * 5th item gets full width.
             *
             * On tablet:
             * normal 2-column layout.
             *
             * On desktop:
             * 3 columns.
             *
             * On XL:
             * 5 columns.
             */

            const isLastItem =
              index === items.length - 1;

            return (
              <motion.div
                key={`${item.label}-${index}`}
                initial={{
                  opacity: 0,
                  y: 8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`
                  group
                  relative
                  flex
                  min-w-0
                  items-center
                  gap-2.5
                  px-3
                  py-3.5

                  transition-all
                  duration-200

                  hover:bg-slate-50/70

                  sm:gap-3
                  sm:px-4
                  sm:py-4

                  lg:px-4

                  xl:min-h-[84px]
                  xl:px-5

                  ${
                    isLastItem
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }

                  ${styles.accent}
                `}
              >
                {/* =================================================
                    SUBTLE ACCENT LINE
                ================================================= */}

                <span
                  className={`
                    absolute
                    left-0
                    top-1/2
                    h-7
                    w-[2px]
                    -translate-y-1/2
                    rounded-r-full
                    opacity-0
                    transition-opacity
                    duration-200
                    group-hover:opacity-100
                    ${styles.dot}
                  `}
                />

                {/* =================================================
                    ICON
                ================================================= */}

                <div
                  className={`
                    relative
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    transition-all
                    duration-200

                    group-hover:scale-105
                    group-hover:shadow-sm

                    sm:h-10
                    sm:w-10

                    ${styles.icon}
                  `}
                >
                  <Icon
                    size={18}
                    stroke={1.8}
                    aria-hidden="true"
                    className="
                      transition-transform
                      duration-200
                      group-hover:scale-105
                    "
                  />
                </div>

                {/* =================================================
                    CONTENT
                ================================================= */}

                <div className="min-w-0 flex-1">
                  {/* Label */}

                  <div className="flex items-center gap-1.5">
                    <span
                      className="
                        block
                        truncate
                        text-[9px]
                        font-bold
                        uppercase
                        tracking-[0.12em]
                        text-slate-400

                        sm:text-[10px]
                      "
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* Value */}

                  <p
                    className="
                      mt-1
                      truncate
                      text-[13px]
                      font-bold
                      leading-5
                      tracking-[-0.01em]
                      text-[#071B3D]

                      sm:text-sm

                      xl:text-[15px]
                    "
                  >
                    {item.value}
                  </p>
                </div>

                {/* =================================================
                    STATUS DOT
                ================================================= */}

                {item.variant && (
                  <span
                    className={`
                      hidden
                      h-1.5
                      w-1.5
                      shrink-0
                      rounded-full
                      opacity-70
                      sm:block
                      ${styles.dot}
                    `}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}