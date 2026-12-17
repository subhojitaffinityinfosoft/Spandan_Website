"use client";

import Image from "next/image";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useState, useRef, useEffect } from "react";
import { IconCheck, IconPencil } from "@tabler/icons-react";
import { useCallBackOtpSent } from "@/hooks/useCallBackOtpSent";
import { useCallBackOtpVerify } from "@/hooks/useCallBackOtpVerify";
import { toast } from "sonner";

/* ---------------- OTP INPUT ---------------- */

function OTPInput({ length = 6, onComplete }: any) {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputs = useRef<HTMLInputElement[]>([]);

  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputs.current[index + 1].focus();
    }

    if (newOtp.every((v) => v !== "")) {
      onComplete(newOtp.join(""));
    }
  };

  const handleKeyDown = (e: any, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handlePaste = (e: any) => {
    const paste = e.clipboardData.getData("text").slice(0, length);

    if (!/^\d+$/.test(paste)) return;

    const pasteArray = paste.split("");
    const newOtp = [...otp];

    pasteArray.forEach((digit: string, i: number) => {
      newOtp[i] = digit;
      if (inputs.current[i]) inputs.current[i].value = digit;
    });

    setOtp(newOtp);

    if (pasteArray.length === length) {
      onComplete(pasteArray.join(""));
    }
  };

  return (
    <div className="flex gap-1 md:gap-3" onPaste={handlePaste}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          maxLength={1}
          ref={(el) => {
            if (el) inputs.current[i] = el;
            }}
          onChange={(e) => handleChange(e.target.value, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          className="w-12 h-12 md:w-14 md:h-14 text-center text-lg font-semibold
          rounded-xl bg-background border border-primary/20
          focus:ring-2 focus:ring-primary/40 focus:border-primary
          transition-all outline-none shadow-sm hover:border-primary/40"
        />
      ))}
    </div>
  );
}

/* ---------------- FLOATING INPUT ---------------- */

function FloatingInput({ name, label }: any) {
  return (
    <div className="relative">
      <Field
        name={name}
        placeholder=" "
        className="peer w-full rounded-full bg-background/90 px-6 pt-5 pb-2
        outline-none border border-primary/20 text-sm
        focus:border-primary focus:ring-2 focus:ring-primary/30"
      />

      <label
        className="absolute left-6 text-muted-foreground transition-all
        top-3.5 text-sm
        peer-focus:top-2 peer-focus:text-xs
        peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
        peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs"
      >
        {label}
      </label>
    </div>
  );
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function RequestCallback() {
  const [step, setStep] = useState("form");
  const [phoneMask, setPhoneMask] = useState("");
  const [otp, setOTP] = useState("");
  const [loadingOtp, setLoadingOtp] = useState(false);
  const [verified, setVerified] = useState(false);

  /* NEW STATES */

  const [otpExpire, setOtpExpire] = useState(60);
  const [isExpired, setIsExpired] = useState(false);

  const { mutate, isError, isPending, isSuccess } = useCallBackOtpSent();

  const {
    mutate: mutateCallOtpVerify,
    isError: isErrorOtpVerify,
    isPending: isPendingOtpVerify,
    isSuccess: isSuccessOtpVerify,
  } = useCallBackOtpVerify();

  const validationSchema = Yup.object({
    name: Yup.string().required(),
    phone: Yup.string().required(),
  });

  /* OTP TIMER */

  useEffect(() => {
    if (step !== "otp") return;

    if (otpExpire <= 0) {
      setIsExpired(true);
      return;
    }

    const timer = setTimeout(() => {
      setOtpExpire((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [otpExpire, step]);

  const sendOtp = (phone: string, name: string) => {
    setLoadingOtp(true);

    mutate(
      {
        api_name: "/api/callbackSendOtp",
        payload: { phone: phone, name: name },
      },
      {
        onSuccess: (response) => {
          const masked = phone.replace(/(\d{2})\d{6}(\d{2})/, "$1••••••$2");

          setVerified(false);
          setPhoneMask(masked);
          setLoadingOtp(false);
          setStep("otp");

          /* RESET TIMER */

          setOtpExpire(60);
          setIsExpired(false);

          toast.success(
            `OTP(One Time Password) has been sent to your number`
          );
        },

        onError: (error) => {
          console.error("Error:", error);
          toast.error("Something went wrong, Please try again later");
        },
      }
    );
  };

  return (
    <div className="max-w-6xl mx-auto md:px-6 py-16">
      <div
        className="grid md:grid-cols-2 gap-10 p-8 rounded-[22px]
      bg-[linear-gradient(346deg,#1c257b30,#3cb0e566,#3f51b524)]"
      >
        {/* IMAGE */}

        <div className="relative w-full h-[240px] md:h-[260px] rounded-[20px] overflow-hidden">
          <Image
            src="/images/enquiry_now.avif"
            alt="doctor"
            fill sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* FORM AREA */}

        <div className="lg:pe-16">
          <h2 className="text-[26px] font-semibold text-primary mb-6">
            Request A CallBack
          </h2>

          <Formik
            initialValues={{
              name: "",
              phone: "",
            }}
            isInitialValid={false}
            validateOnMount
            validateOnChange
            validateOnBlur
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
              if (isExpired) {
                toast.error("OTP expired. Please resend OTP.");
                return;
              }

              mutateCallOtpVerify(
                {
                  api_name: "/api/callbackOtpVerify",
                  payload: { ...values, otp },
                },
                {
                  onSuccess: (response) => {
                    toast.success(
                      `Request has been successfully submitted`
                    );
                        resetForm();
                        setOTP("");
                        setPhoneMask("");
                        setStep("form");
                        setVerified(false);
                        setOtpExpire(60);
                        setIsExpired(false);
                  },
                  onError: (error) => {
                    console.error("Error:", error);
                    toast.error("Something went wrong, Please try again later");
                  },
                }
              );
            }}
          >
            {({ values, isValid }) => (
              <Form className="space-y-6">
                {/* FORM STEP */}

                {step === "form" && (
                  <div className="space-y-6">
                    <FloatingInput name="name" label="Full Name" />

                    <div className="relative">
                      <Field
                        name="phone"
                        placeholder=" "
                        className="peer w-full rounded-full bg-background/90 px-6 pt-5 pb-2
                        outline-none border border-primary/20 text-sm pr-28
                        focus:border-primary focus:ring-2 focus:ring-primary/30"
                      />

                      <label
                        className="absolute left-6 text-muted-foreground transition-all
                        top-3.5 text-sm
                        peer-focus:top-2 peer-focus:text-xs
                        peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                        peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs"
                      >
                        Mobile Number
                      </label>

                      <button
                        disabled={!isValid}
                        type="button"
                        onClick={() => {
                          sendOtp(values.phone, values.name);
                        }}
                        className="absolute right-5 top-1/2 -translate-y-1/2 text-primary text-sm font-medium"
                      >
                        {isPending ? "Sending..." : "Send OTP"}
                      </button>
                    </div>
                  </div>
                )}

                {/* OTP STEP */}

                {step === "otp" && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <p className="text-sm text-muted-foreground">
                        Enter the 6-digit verification code sent to
                        <span className="font-semibold text-primary ml-1">
                          +91 {phoneMask}
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setOTP("");
                          setStep("form");
                        }}
                        className="text-primary hover:scale-110 transition"
                      >
                        <IconPencil size={16} />
                      </button>
                    </div>

                    {/* TIMER */}

                    <p className="text-xs text-muted-foreground">
                      OTP expires in {otpExpire}s
                    </p>

                    <OTPInput
                      length={6}
                      onComplete={(e: any) => {
                        setOTP(e);
                      }}
                    />

                    {/* RESEND OTP */}

                    {isExpired && (
                      <button disabled={isPending}
                        type="button"
                        onClick={() =>
                          sendOtp(values.phone, values.name)
                        }
                        className="text-primary text-sm font-medium"
                      >
                        {isPending ? (
                            'Resending OTP...'
                        ) : (
                            "Resend OTP"
                        )}
                        
                      </button>
                    )}
                  </div>
                )}

                {/* SUBMIT */}

                <button
                  type="submit"
                  disabled={otp?.length != 6 || isExpired}
                  className="w-full rounded-full flex items-center justify-center py-3 bg-primary text-background
                  hover:opacity-90 transition disabled:opacity-50"
                >
                  {isPendingOtpVerify ? (
                    <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    "Request CallBack"
                  )}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}