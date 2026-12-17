"use client";

import { useHydrateAuth } from "@/hooks/useHydrateAuth";

export default function AuthProvider({ children }:any) {
  useHydrateAuth();
  return children;
}