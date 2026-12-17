"use client";
import { useMutation } from "@tanstack/react-query";
import { bookSendOtp } from "@/services/apiBookSendOTP";

export const useBookSendOtp = () => {
  return useMutation({
    mutationFn: bookSendOtp,
  });
};