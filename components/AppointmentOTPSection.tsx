"use client";

import { ErrorMessage } from "formik";
import { IconDeviceMobile } from "@tabler/icons-react";
import OTPInput from "./OTPInput";
import { useOtpTimer } from "@/hooks/useOtpTimer";
import { useEffect, useRef } from "react";

type Props = {
  mobile: string;
  otp: string;
  setOtp: (otp: string) => void;
  onChangeNumber: () => void;
  onResend?: () => void;
  onOtpComplete?: (otp: string) => void;
  isVerifying: boolean;
};

export default function OTPSection({
  mobile,
  otp,
  setOtp,
  onChangeNumber,
  onResend,
  onOtpComplete,
  isVerifying,
}: Props) {
  const { timeLeft, expired, reset } = useOtpTimer(30);
  const triggered = useRef(false);

  /* ✅ OTP AUTO TRIGGER */
  useEffect(() => {
    if (otp.length === 6 && !triggered.current) {
      triggered.current = true;
      onOtpComplete?.(otp);
    }

    if (otp.length < 6) {
      triggered.current = false;
    }
  }, [otp]);

  const masked =
    mobile?.slice(0, 2) + "******" + mobile?.slice(-2);

  return (
    <div className="space-y-6 relative">

      {/* 🔥 LOADER OVERLAY */}
      {isVerifying && (
        <div className="absolute inset-0 z-20 bg-primary/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl">
          <span className="w-8 h-8 border-2 border-background border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-background font-medium text-sm">
            Verifying OTP...
          </p>
        </div>
      )}

      {/* HEADER */}
      <div className="text-center">
        <h2 className="text-xl font-semibold">Verify OTP</h2>

        <div className="flex justify-center items-center gap-3 mt-3">
          <IconDeviceMobile />
          <span>OTP Sent To {masked}</span>

          <button
            onClick={onChangeNumber}
            className="text-primary text-xs"
          >
            Change
          </button>
        </div>
      </div>

      {/* OTP BOX */}
      <div className="p-5 bg-primary rounded-lg space-y-4">

        <OTPInput value={otp} onChange={setOtp} disabled={isVerifying} />

        <ErrorMessage
          name="otp"
          component="div"
          className="text-destructive text-center text-sm"
        />

        {/* TIMER */}
        <div className="flex justify-between text-background text-sm">
          {!expired ? (
            <span>Resend in 00:{String(timeLeft).padStart(2, "0")}</span>
          ) : (
            <span>OTP expired</span>
          )}

          {expired && (
            <button
              className="hover:underline cursor-pointer"
              onClick={() => {
                onResend?.();
                reset();
              }}
            >
              Resend
            </button>
          )}
        </div>
      </div>
    </div>
  );
}