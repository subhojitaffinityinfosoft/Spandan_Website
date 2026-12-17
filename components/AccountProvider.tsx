"use client";

import { useHydrateAccount } from "@/hooks/useUserAccountDetails";

export default function AccountProvider({ children }:any) {
  useHydrateAccount();
  return children;
}