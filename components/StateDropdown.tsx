"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconCheck, IconChevronDown, IconMapPin } from "@tabler/icons-react";
import { useStateFilterStore, StateItem } from "@/store/useStateFilterStore";

type StateDropdownProps = {
  states: StateItem[]; // Updated to accept array of objects
  isWhiteHeader?: boolean;
  className?: string;
  variant?: "auto" | "icon";
};

export default function StateDropdown({
  states,
  isWhiteHeader = true,
  className = "",
  variant = "auto",
}: StateDropdownProps) {
  const activeStateName = useStateFilterStore((s) => s.activeStateName);
  const setActiveStateName = useStateFilterStore((s) => s.setActiveStateName);

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Close on outside click + Escape key
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Pass only the name, the store will find the ID automatically
  const handleSelect = (name: string) => {
    setActiveStateName(name);
    setOpen(false);
  };

  const isIconVariant = variant === "icon";

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center justify-center gap-1.5 h-9 px-3 rounded-full text-[12px] font-semibold transition-all shadow-sm group/drop relative overflow-hidden outline-none ${
          isWhiteHeader
            ? "bg-primary text-white"
            : "bg-white/90 text-primary backdrop-blur-md"
        } ${isIconVariant ? "border border-primary/20" : ""}`}
      >
        {/* Hover Highlight Layer */}
        <span
          className={`absolute top-0 left-0 w-full h-full -translate-x-full -translate-y-full group-hover/drop:translate-x-0 group-hover/drop:translate-y-0 transition-transform duration-500 ease-out ${
            isWhiteHeader ? "bg-[#031b4e]" : "bg-gray-100"
          }`}
        />

        {/* Map Pin Icon for Mobile/Icon Variant */}
        <IconMapPin size={16} className="relative z-10 shrink-0" />

        <span className="max-w-[85px] sm:max-w-[110px] truncate relative z-10">
          {activeStateName === "All" ? "All States" : activeStateName}
        </span>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex relative z-10 shrink-0"
        >
          <IconChevronDown size={14} />
        </motion.span>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute top-full mt-2 w-56 max-h-72 overflow-y-auto rounded-2xl border border-gray-100 bg-white p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.15)] z-[10000] ${
              isIconVariant ? "right-0" : "left-0 sm:right-0"
            }`}
          >
            <li className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              Select State
            </li>

            {/* Static "All" Option */}
            <li role="option" aria-selected={activeStateName === "All"}>
              <button
                type="button"
                onClick={() => handleSelect("All")}
                className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm text-left transition-colors ${
                  activeStateName === "All"
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-gray-700 hover:bg-gray-50 hover:text-primary"
                }`}
              >
                <span className="truncate">All States</span>
                {activeStateName === "All" && <IconCheck size={16} className="shrink-0" />}
              </button>
            </li>

            {/* Dynamic Data Mapping */}
            {states.map((stateItem) => {
              const isActive = activeStateName === stateItem.state_name;
              return (
                <li key={stateItem.state_id} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onClick={() => handleSelect(stateItem.state_name)}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm text-left transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-gray-700 hover:bg-gray-50 hover:text-primary"
                    }`}
                  >
                    <span className="truncate">{stateItem.state_name}</span>
                    {isActive && <IconCheck size={16} className="shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}