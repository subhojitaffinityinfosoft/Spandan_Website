"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { IconDeviceMobile } from "@tabler/icons-react";
import OTPSection from "./AppointmentOTPSection";
import { useLoginOTPSend } from "@/hooks/useLoginOTPSend";
import { toast } from "sonner";
import { useLogin } from "@/hooks/useLogin";
import { useRouter } from "next/navigation";
import Link from "next/link";

const mobileSchema = Yup.object({
  mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Enter valid mobile number")
    .required("Mobile number is required"),
});

const otpSchema = Yup.object({
  otp: Yup.string()
    .length(6, "OTP must be 6 digits")
    .required("OTP required"),
});

export default function LoginForm() {
     const router = useRouter();
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [isVerifying, setIsVerifying] = useState(false);
  const {mutate: mutateLoginOTPSend,isPending: isPending} = useLoginOTPSend(); 
  const {mutate: mutateLogin,isPending: isPendingLogin} = useLogin(); 
 
  const loginSendOTP = (values:any) =>{
       mutateLoginOTPSend(
            {
            api_name: "/api/loginOTPSend",
            payload: { ...values },
            },
            {
            onSuccess: (response) => {
                
                if(response?.suc == 1){
                    setStep("otp");
                    toast.success(`OTP has been sen to you mobile number`);  
                }
                else{
                    toast.error(response?.msg);  
                }
            },
            onError: (error) => {
                // console.error("Error:", error?.message);
                toast.error("Something went wrong, Please try again later");
            },
            }
        );
  }


  return (
    <div className="w-full max-w-md text-background space-y-8">
      <h2 className="text-2xl font-semibold text-center">
        Login to HMS Portal
      </h2>

      <Formik
        initialValues={{
          mobile: "",
          otp: "",
        }}
        validationSchema={step === "mobile" ? mobileSchema : otpSchema}
        onSubmit={(values) => {
          if (step === "mobile") {
            loginSendOTP(values)
          } else {
            setIsVerifying(true);
            setTimeout(() => {
              setIsVerifying(false);
              alert("OTP Verified");
            }, 2000);
          }
        }}
      >
        {({ values, isValid, setFieldValue }) => (
          <Form className="space-y-6">

            {/* MOBILE STEP */}
            {step === "mobile" && (
              <>
                <div>
                  <label className="text-sm mb-2 block">
                    Mobile Number *
                  </label>

                  <div className="relative">
                    <IconDeviceMobile
                      size={20}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/50 z-50"
                    />

                    <span className="absolute right-11 top-1/2 -translate-y-1/2 h-5 w-px bg-primary/50 z-50"></span>

                    <Field
                      name="mobile"
                      placeholder="Enter mobile number"
                      className="w-full rounded-full pl-6 pr-16 py-3
                      bg-background/80 backdrop-blur-md text-foreground
                      outline-none border border-background/30 focus:border-primary"
                    />
                  </div>

                  <ErrorMessage
                    name="mobile"
                    component="div"
                    className="text-destructive text-sm mt-1"
                  />
                </div>

                {/* <button
                  type="submit"
                  disabled={!isValid}
                  className="w-full bg-primary rounded-full py-3"
                >
                  Send OTP
                </button> */}

                 <button
                    disabled={!isValid || isPending}
                    className="w-full relative overflow-hidden flex
                    items-center gap-3 bg-[#031b4e]
                    rounded-full px-6 py-3 text-sm group/btn justify-center cursor-pointer
                    disabled:opacity-60 disabled:cursor-not-allowed"
                    >

                    {/* Top-left color */}
                    <span
                        className="
                        absolute top-0 left-0 w-full h-full
                        bg-primary
                        -translate-x-full -translate-y-full
                        group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>

                    {/* Bottom-right color */}
                    <span
                        className="
                        absolute bottom-0 right-0 w-full h-full
                        bg-primary
                        translate-x-full translate-y-full
                        group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                        transition-transform duration-500 ease-out
                        "
                    ></span>

                    {/* Button Content */}
                    <span className="relative z-10 flex items-center gap-2 group-hover/btn:text-background transition-colors duration-300">

                        {isPending ? (
                        <>
                            {/* Spinner */}
                            <span className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin"></span>

                            Sending...
                        </>
                        ) : (
                        "Send OTP"
                        )}

                    </span>

                    </button>
              </>
            )}

            {/* OTP STEP */}
            {step === "otp" && (
              <OTPSection
                mobile={values.mobile}
                otp={values.otp}
                setOtp={(otp) => setFieldValue("otp", otp)}
                isVerifying={isPendingLogin}
                onChangeNumber={() => {
                  setStep("mobile");
                  setFieldValue("otp", "");
                }}
                onOtpComplete={(e)=>{
                     mutateLogin(
                        {
                        api_name: "/api/login",
                        payload: { ...values,otp:e },
                        },
                        {
                        onSuccess: (response) => {
                            if(response?.suc == 1){
                                setStep("mobile");  
                                setFieldValue("otp", "");
                                setFieldValue("mobile", "");
                                router.push('/main/dashboard')
                            }
                            else{
                                toast.error(response?.msg);  
                            }
                        },
                        onError: (error) => {
                            console.error("Error:", error);
                            toast.error("Something went wrong, Please try again later");
                        },
                        }
                    );
                }}
                onResend={() => loginSendOTP(values)}
              />
            )}

          </Form>
        )}
      </Formik>

            <div className="text-center mt-6">
              <Link
                href="/home"
                className="text-sm text-background hover:text-primary transition-all"
              >
                ← Go to Home Screen
              </Link>
            </div>
    </div>
  );
}