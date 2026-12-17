"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { IconClockHour3 } from "@tabler/icons-react";

/* ===========================================
   Animation Variant
=========================================== */

const fadeUp:any = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

/* ===========================================
   Policy Card
=========================================== */

interface PolicyCardProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}

export function PolicyCard({
  icon,
  title,
  children,
}: PolicyCardProps) {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="mb-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:shadow-xl"
    >
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-[#32226e]">
          {icon}
        </div>

        <h2 className="text-2xl font-bold text-slate-800">
          {title}
        </h2>
      </div>

      <div className="space-y-4 leading-8 text-slate-600">
        {children}
      </div>
    </motion.section>
  );
}

/* ===========================================
   Refund Card
=========================================== */

interface RefundCardProps {
  color: string;
  title: string;
  subtitle: string;
}

export function RefundCard({
  color,
  title,
  subtitle,
}: RefundCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`rounded-2xl border p-6 shadow-sm transition-all ${color}`}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/60 backdrop-blur">
        <IconClockHour3
          size={26}
          stroke={2}
        />
      </div>

      <h3 className="text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 opacity-80">
        {subtitle}
      </p>
    </motion.div>
  );
}