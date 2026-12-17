"use client";
import { useMutation } from "@tanstack/react-query";
import { createOrder } from "@/services/apiCreateOrder";

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: createOrder,
  });
};