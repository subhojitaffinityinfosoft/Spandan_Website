"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function StatusCard({
  title,
  value,
  icon,
  change,
}: {
  title: string;
  value: string;
  icon: ReactNode;
  change: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between"
    >
      <div>
        <p className="text-sm text-gray-500">{title}</p>

        <h3 className="text-2xl font-semibold text-gray-900 mt-1">
          {value}
        </h3>

        {/* <p className="text-xs text-green-600 mt-1">{change}</p> */}
      </div>

      <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
    </motion.div>
  );
}