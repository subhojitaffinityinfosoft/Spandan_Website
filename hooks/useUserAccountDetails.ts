// hooks/useAuth.ts
"use client";

import { useAccountStore } from "@/store/useAccount";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect, useState } from "react";

export function useHydrateAccount() {
  const setAccountDtls = useAccountStore((s) => s.setAccountDtls);
//   const token = useAuthStore((s) => s.access_token);
  useEffect(() => {
    // if(token){
    // console.log('TOKEN ---> ' + token)
    fetch("/api/user", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setAccountDtls(data?.data);
      })
      .catch(() => {
        setAccountDtls(null)})
    // }

  }, [setAccountDtls]);
}