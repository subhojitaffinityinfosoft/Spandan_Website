"use client";
import { useMutation } from "@tanstack/react-query";
import { bookOtpVerify } from "@/services/apiBookOTPVerify";
import { loginOTPSend } from "@/services/apiloginOTPSend";

export const useLoginOTPSend = () => {
  return useMutation({
    mutationFn: loginOTPSend,
  });
};