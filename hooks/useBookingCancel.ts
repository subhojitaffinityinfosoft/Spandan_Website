"use client";
import { bookingCancel } from "@/services/apiBookingCancel";
import { useMutation } from "@tanstack/react-query";

export const useBookingCancel = () => {
  return useMutation({
    mutationFn: bookingCancel,
  });
};