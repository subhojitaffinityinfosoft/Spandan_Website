"use client";

import { useMemo } from "react";

type Option = {
  label: string;
  value: number;
};

type Config = {
  start: number;
  end: number;
  step?: number;
  reverse?: boolean;
};

export function useNumberOptions({
  start,
  end,
  step = 1,
  reverse = false,
}: Config): Option[] {
  return useMemo(() => {
    const options: Option[] = [];

    if (reverse) {
      for (let i = end; i >= start; i -= step) {
        options.push({
          label: String(i),
          value: i,
        });
      }
    } else {
      for (let i = start; i <= end; i += step) {
        options.push({
          label: String(i),
          value: i,
        });
      }
    }

    return options;
  }, [start, end, step, reverse]);
}