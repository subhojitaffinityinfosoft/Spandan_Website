"use client";
import { login } from "@/services/apiLogin";
import { useMutation } from "@tanstack/react-query";

export const useLogin = () => {
  return useMutation({
    mutationFn: login,
  });
};