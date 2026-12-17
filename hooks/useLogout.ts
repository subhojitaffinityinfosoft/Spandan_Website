"use client";
import { logout } from "@/services/apiLogout";
import { useMutation } from "@tanstack/react-query";
export const useLogout = () => {
  return useMutation({
    mutationFn: logout,
  });
};