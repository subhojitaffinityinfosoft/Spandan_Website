"use client";
import { useMutation } from "@tanstack/react-query";
import { bookOtpVerify } from "@/services/apiBookOTPVerify";

export const useBookOtpVerify = () => {
  return useMutation({
    mutationFn: bookOtpVerify,
  });
};