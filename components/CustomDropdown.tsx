"use client";

import { useEffect, useRef, useState } from "react";
import {
  IconChevronDown,
  IconSearch,
  IconCheck,
} from "@tabler/icons-react";

type Props = {
  label: string;
  placeholder?: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

export default function CustomDropdown({
  label,
  placeholder = "Search...",
  options,
  value,
  onChange,
}: Props) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);

  const [search, setSearch] = useState("");

  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const filteredOptions = options.filter(
    (option) =>
      option
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div
      ref={dropdownRef}
      className="relative w-full md:w-[260px]"
    >
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`
          w-full
          h-[52px]
          rounded-2xl
          border
          px-4
          flex
          items-center
          justify-between
          bg-background
          transition-all
          duration-200
          shadow-sm
          hover:shadow-md
          ${
            open
              ? "border-primary ring-4 ring-primary/10"
              : "border-gray-200"
          }
        `}
      >
        <div className="flex flex-col items-start">
          <span className="text-[11px] text-gray-400">
            {label}
          </span>

          <span
            className={`text-[10px] font-medium ${
              value
                ? "text-gray-900"
                : "text-gray-400"
            }`}
          >
            {value || placeholder}
          </span>
        </div>

        <IconChevronDown
          size={18}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      <div
        className={`
          absolute
          top-[110%]
          left-0
          w-full
          bg-background
          rounded-2xl
          border
          border-gray-200
          shadow-2xl
          overflow-hidden
          z-50
          transition-all
          duration-200
          origin-top
          ${
            open
              ? "opacity-100 scale-100 visible"
              : "opacity-0 scale-95 invisible"
          }
        `}
      >
        {/* Search */}
        <div className="p-3 border-b border-gray-100">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder={`Search ${label}`}
              className="
                w-full
                h-11
                rounded-xl
                bg-gray-50
                border
                border-gray-200
                pl-11
                pr-4
                text-sm
                outline-none
                focus:border-primary
                focus:ring-4
                focus:ring-primary/10
              "
            />

            <IconSearch
              size={18}
              className="
                absolute
                left-3
                top-1/2
                -translate-y-1/2
                text-gray-400
              "
            />
          </div>
        </div>

        {/* Options */}
        <div className="max-h-[260px] overflow-y-auto p-2">
          {/* All option */}
          <button
            onClick={() => {
              onChange("");
              setOpen(false);
              setSearch("");
            }}
            className="
              w-full
              flex
              items-center
              justify-between
              px-4
              py-3
              rounded-xl
              text-sm
              transition-all
              hover:bg-primary/10
            "
          >
            <span>All {label}</span>

            {!value && (
              <IconCheck
                size={16}
                className="text-primary"
              />
            )}
          </button>

          {filteredOptions.map((option) => {
            const active = value === option;

            return (
              <button
                key={option}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                  setSearch("");
                }}
                className={`
                  w-full
                  flex
                  text-start
                  items-center
                  justify-between
                  px-4
                  py-3
                  rounded-xl
                  text-sm
                  transition-all
                  ${
                    active
                      ? "bg-primary/10 text-primary"
                      : "hover:bg-gray-50"
                  }
                `}
              >
                <span className="text-[11px]">{option}</span>

                {active && (
                  <IconCheck
                    size={16}
                    className="text-primary"
                  />
                )}
              </button>
            );
          })}

          {filteredOptions.length === 0 && (
            <div className="py-8 text-center text-sm text-gray-400">
              No results found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}