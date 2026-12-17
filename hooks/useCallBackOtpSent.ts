"use client";

import { useMutation } from "@tanstack/react-query";
import { callBackSentOtp } from "@/services/callBackSentOtp";

export const useCallBackOtpSent = () => {
  return useMutation({
    mutationFn: callBackSentOtp,
  });
};