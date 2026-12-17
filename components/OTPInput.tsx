"use client";

import { useRef } from "react";

type Props = {
  value: string;
  onChange: (otp: string) => void;
  disabled:boolean
};

export default function OTPInput({ value, onChange,disabled }: Props) {
  const refs = useRef<HTMLInputElement[]>([]);

  const handleChange = (val: string, i: number) => {
    if (!/^\d*$/.test(val)) return;

    if (val.length > 1) {
      onChange(val.slice(0, 6));
      return;
    }

    const arr = value.split("");
    arr[i] = val;
    onChange(arr.join(""));

    if (val && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKeyDown = (e: any, i: number) => {
    if (e.key === "Backspace") {
      if (!value[i] && i > 0) {
        refs.current[i - 1]?.focus();
      }

      const arr = value.split("");
      arr[i] = "";
      onChange(arr.join(""));
    }
  };

  return (
    <div className="flex gap-3 justify-center">
      {Array.from({ length: 6 }).map((_, i) => (
        <input
        disabled={disabled}
        key={i}
        ref={(el) => {
          if (el) refs.current[i] = el;
        }}
        value={value[i] || ""}
        onChange={(e) => handleChange(e.target.value, i)}
        onKeyDown={(e) => handleKeyDown(e, i)}
        maxLength={1}
        inputMode="numeric"
        className="w-12 h-12 text-center text-lg font-semibold rounded-md
        bg-background border border-transparent text-foreground
        focus:border-primary focus:ring-2 focus:ring-primary/30
        transition-all outline-none"
      />
      ))}
    </div>
  );
}