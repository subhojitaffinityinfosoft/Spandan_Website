"use client";

import { useUnitDetails } from "@/hooks/useUnitDetails";

export default function UnitDetailsLoader() {
  useUnitDetails();
  return null;
}