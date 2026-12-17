// hooks/useAuth.ts
"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useEffect, useState } from "react";

export function useHydrateAuth() {
  const setToken = useAuthStore((s) => s.setToken);
  const setLoading = useAuthStore((s) => s.setLoading);
  useEffect(() => {
    fetch("/api/me", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setToken(data?.access_token || null);
      })
      .catch(() => setToken(null))
      .finally(() => setLoading(false));
  }, [setToken, setLoading]);
}