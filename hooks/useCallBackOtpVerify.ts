"use client";
import { useMutation } from "@tanstack/react-query";
import { callbackOtpVerify } from "@/services/callbackOtpVerify";

export const useCallBackOtpVerify = () => {
  return useMutation({
    mutationFn: callbackOtpVerify,
  });
};