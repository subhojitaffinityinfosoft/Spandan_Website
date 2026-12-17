// "use client";

// import Cookies from "js-cookie";
// import { motion, AnimatePresence } from "framer-motion";
// import { IconX } from "@tabler/icons-react";
// import { Formik, Form } from "formik";
// import * as Yup from "yup";
// import FormInput from "./FormInput";
// import FormSelect from "./FormSelect";
// import { useNumberOptions } from "@/hooks/useRangeNumber";
// import moment from "moment";
// import { useState, useRef, useEffect } from "react";
// import OTPSection from "./AppointmentOTPSection";
// import { useBookSendOtp } from "@/hooks/useBookSendOTP";
// import { useBookOtpVerify } from "@/hooks/useBookOtpVerify";
// import { toast } from "sonner";
// import { DoctorList } from "@/types/doctor";
// import BookingStepper from "./AppBookingStepper";
// import { useQuery } from "@tanstack/react-query";
// import { userData } from "@/services/apiuserData";
// import { PatientListDropdown } from "@/types/patient";
// import { useCreateOrder } from "@/hooks/useCreateOrder";
// import { useAuthStore } from "@/store/useAuthStore";
// import { useAccountStore } from "@/store/useAccount";
// import Image from "next/image";

// type Props = {
//   isOpen: boolean;
//   onClose: () => void;
//   selectedDate: any;
//   selectedTime: any;
//   id: any;
//   doctor: DoctorList | undefined;
//   schedule_id:number
// };

// type SelectOption = {
//   label: string;
//   value: string | number;
//   data?: any;
// };

// type FormValues = {
//   mobile: string;
//   otp: string;
//   email:string;
//   selected_patient: PatientListDropdown | null;

//   name: string;

//   age: string;
//   month: SelectOption | null;
//   day: SelectOption | null;

//   gender_id: SelectOption | null;
//   doctor_id:number;
//   patient_type: "existing" | "new";
// };

// const genderOptions = [
//   { value: "Male", label: "Male" },
//   { value: "Female", label: "Female" },
//   { value: "Others", label: "Others" },
// ];

// /* ---------------- VALIDATION ---------------- */

// const Step1Schema = Yup.object({
//   mobile: Yup.string()
//     .required("*Phone Is Required!!")
//     .matches(/^[0-9]{10}$/, "*Enter valid mobile number"),
//   doctor_id: Yup.number().required("*Doctor Id Is Required!!")
// });

// const Step2Schema = Yup.object({
//   otp: Yup.string()
//     .length(6, "*OTP must be 6 digits")
//     .required("*OTP is required"),
// });

// const Step3Schema = Yup.object({
//   patient_type: Yup.string().required(),
//   selected_patient: Yup.object()
//     .nullable()
//     .when("patient_type", {
//       is: "existing",
//       then: (schema) =>
//         schema.required(
//           "*Please select patient"
//         ),
//     }),
//   name: Yup.string().when("patient_type", {
//     is: "new",
//     then: (schema) =>
//       schema.required("*Name Is Required!!"),
//   }),

//   email: Yup.string().email('*Please provide valid email').required('*Please provide email'),

//   age: Yup.string().when("patient_type", {
//     is: "new",
//     then: (schema) =>
//       schema.required("*Age Is Required!!"),
//   }),

//   gender_id: Yup.object()
//     .nullable()
//     .when("patient_type", {
//       is: "new",
//       then: (schema) =>
//         schema.required(
//           "*Gender Is Required!!"
//         ),
//     }),
// });
// export default function AppointmentModal({
//   isOpen,
//   onClose,
//   selectedDate,
//   selectedTime,
//   id,
//   doctor,
//   schedule_id = 0
// }: Props) {
//   const [imageSrc, setImageSrc] = useState(doctor?.doctor_image || "/images/dummy-doctor.jpg");
  
//   const setToken = useAuthStore((s) => s.setToken);
//   const token = useAuthStore((s) => s.access_token);
//   const setAccountDtls = useAccountStore(s => s.setAccountDtls)
//   const account_dtls = useAccountStore(s => s.account_dtls)
//   const formikRef = useRef<any>(null);
//   const [step, setStep] = useState<1 | 2 | 3>(account_dtls ? 3 : 1);
//   const [patients, setPatients] = useState<PatientListDropdown[]>([]);
//   const [isExistingPatient, setIsExistingPatient] = useState(false);


//   useEffect(() => {
//     if (isOpen) {
//       setStep(account_dtls ? 3 : 1);
//       if(account_dtls){
//         formikRef?.current?.setFieldValue(account_dtls?.mobile);
//           fetchExistingPatientData();
//       }
//     }
//   }, [isOpen, account_dtls]);

//   const fetchExistingPatientData = async () =>{
//     try{
//         const userResponse = await refetchUserData();
//     }
//     catch(err:any){
//       console.log(err?.message)
//     }
//   }

//   const monthOptions = useNumberOptions({
//     start: 0,
//     end: 11,
//   });

//    const dayOptions = useNumberOptions({
//     start: 0,
//     end: 31,
//   });

//   const {
//     data:md_user_data,
//     refetch: refetchUserData,
//     isFetching,
//     error
//   } = useQuery({
//     queryKey: ["userdata"],
//     queryFn: () => userData({api_name:`/api/userData`}),
//     staleTime: 1000 * 60 * 5,
//     enabled: false, // prevent auto call
//   });

//     const {
//     data:md_account_data,
//     refetch: refetchAccount,
//     isFetching:isAccountFetching,
//     error:isErrorInAccount
//   } = useQuery({
//     queryKey: ["user"],
//     queryFn: () => userData({api_name:`/api/user`}),
//     staleTime: 1000 * 60 * 5,
//     enabled: false, // prevent auto call
//   });
//   /* ---------------- SEND OTP ---------------- */

//   /******* Book Appointment */
//   const {
//     mutate: mutateCreateOrder,
//     isPending: isCreateOrderPending,
//   } = useCreateOrder();

//   const {
//     mutate: mutateBookOTPVerify,
//     isPending: isPendingVerifyOTP,
//   } = useBookOtpVerify();
//   /******** End */

//   const {
//     mutate: mutateBookSendOTP,
//     isPending: isPendingSendOTP,
//   } = useBookSendOtp();

//   const bookSendOTP = (data: FormValues) => {
//     mutateBookSendOTP(
//       {
//         api_name: "/api/bookingSendOTP",
//         payload: {
//           day:0,
//           month:0,
//           gender_id:"",
//           age:0,
//           mobile:data?.mobile,
//           doctor_id:data?.doctor_id,
//           name:"",
//           email:data?.email
//         },
//       },
//       {
//         onSuccess: (response) => {
//           if (response?.suc === 1) {
//             toast.success(`OTP has been sent to ${data?.mobile}`);
//             setStep(2);
//           } else {
//             toast.error(response?.msg);
//           }
//         },

//         onError: (error: any) => {
//           toast.error("Something went wrong, Please try again later");
//         },
//       }
//     );
//   };

//   /* ---------------- VERIFY OTP ---------------- */

//   const handleVerifyOTP = (
//     otp: string,
//     values: FormValues
//   ) => {
//     // if (!token) return;

//     mutateBookOTPVerify(
//       {
//         api_name: "/api/bookingOTPVerify",
//         payload: {
//           otp,
//           mobile: values.mobile,
//           email:values.email
//         },
//       },
//       {
//         onSuccess: async (response) => {
//           if (response?.suc === 1) {
//             toast.success("OTP Verified Successfully");
//             const userResponse = await refetchUserData();
//             if(!userResponse?.error){
//               setToken(response?.data?.token);
//               const accountResponse = await refetchAccount();
//               if(!accountResponse?.error){
//                 setAccountDtls(accountResponse?.data?.data)
//               }
//               setStep(3);
//             }
//             else{
//                toast.error("Failed to fetch patient according to mobile number");
//             }
//           } else {
//             toast.error(response?.msg);
//           }
//         },

//         onError: (error: any) => {
//           toast.error("Something went wrong, Please try again later");
//         },
//       }
//     );
//   };

//   /* ---------------- GET PATIENTS ---------------- */

//   const getPatients = async (mobile: string) => {
//     try {
//       const res = await fetch(
//         `/api/getPatients?mobile=${mobile}`
//       );

//       const data = await res.json();

//       setPatients(data?.data || []);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   /* ---------------- FINAL BOOKING ---------------- */

//   const createAppointment = (values: FormValues) => {
//     // console.log(Cookies.get("access_token"))
//     const payload = {
//       mobile: values?.mobile,
//       member_id: values.selected_patient?.id || 0,
//       name: values.name,
//       age: values.age,
//       month: values.month?.value || 0,
//       day: values.day?.value || 0,
//       gender_id: values.gender_id?.value || '',
//       appointment_date: moment(selectedDate,"DD/MM/YYYY").format("YYYY-MM-DD"),
//       appointment_slot: selectedTime,
//       doctor_id: values?.doctor_id,
//       schedule_id:schedule_id,
//       unit_id:doctor?.unit_id,
//       email:values.email
//     };

//     // toast.success("Appointment Created");

//      mutateCreateOrder(
//       {
//         api_name: "/api/createOrder",
//         payload
//       },
//       {
//         onSuccess: (response) => {
//           if (response?.suc === 1) {
//                 const dt:any = {
//                   ...account_dtls,
//                   email:values?.email
//                 }
//                 setAccountDtls(dt)
//                startPayment(doctor?.online_fees || 0,values,response?.data?.order_id);
//           } else {
//             toast.warning(response?.msg);
//           }
//         },

//         onError: (error: any) => {

//          toast.error("Something went wrong, Please try again later");

//           // toast.error(error?.response);
//         },
//       }
//     );
 
//   };

//   /* ---------------- PAYMENT ---------------- */

//   const startPayment = (
//     amount: number,
//     user: FormValues,
//     order_id: string
//   ) => {
//     const formEl = document.createElement("form");

//     formEl.method = "POST";

//     formEl.action =
//       "https://api.razorpay.com/v1/checkout/embedded";

//     const fields: any = {
//       key_id: doctor?.opd_booking_account == "advance" ? process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID :  process.env.NEXT_PUBLIC_RAZORPAY_LIVE_KEY_ID,
//       amount: amount * 100,
//       currency: "INR",
//       order_id,
//       name: user.name,
//       description: "Doctor Appointment",
//       "prefill[name]": user.name,
//       "prefill[email]":user.email,
//       "prefill[contact]": user.mobile,
//       callback_url: `${process.env.NEXT_PUBLIC_PAYMENT_URL}/payemt/store`,
//       cancel_url:`${process.env.NEXT_PUBLIC_APP_URL}/main/payment-status/${order_id}`,
//     };
//     console.log(fields)
//     Object.keys(fields).forEach((key) => {
//       const input = document.createElement("input");

//       input.type = "hidden";

//       input.name = key;

//       input.value = fields[key];

//       formEl.appendChild(input);
//     });

//     document.body.appendChild(formEl);

//     formEl.submit();
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-md"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//         >
//           <motion.div
//             className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl bg-background/80 backdrop-blur-2xl"
//             initial={{
//               scale: 0.85,
//               opacity: 0,
//               y: 60,
//             }}
//             animate={{
//               scale: 1,
//               opacity: 1,
//               y: 0,
//             }}
//             exit={{
//               scale: 0.85,
//               opacity: 0,
//               y: 60,
//             }}
//           >
//             {/* CLOSE */}
//             <button
//               onClick={() => {
//                 setStep(account_dtls ? 3 : 1);
//                 setPatients([]);
//                 setIsExistingPatient(false);
//                 formikRef.current?.resetForm();
//                 onClose();
//               }}
//               className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/70"
//             >
//               <IconX size={18} />
//             </button>

//             <div className="grid md:grid-cols-2">
//               {/* LEFT PANEL */}
//               <div className="relative hidden md:flex flex-col justify-between p-6 bg-gradient-to-br from-primary/60 via-primary/50 to-primary text-background">
//                 {/* GLOW */}
//                 <div className="absolute inset-0 opacity-30">
//                   <div className="w-72 h-72 bg-background/20 rounded-full blur-3xl absolute -top-10 -left-10" />

//                   <div className="w-72 h-72 bg-background/10 rounded-full blur-3xl absolute bottom-0 right-0" />
//                 </div>

//                 {/* DOCTOR */}
//                 <div className="relative z-10 flex items-center gap-4">
//                   <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-background/50">
//                     <Image
//                       src={
//                        imageSrc
//                       }
//                       blurDataURL="/images/placeholder.png"
//                       alt="doctor"
//                       height={56}
//                       width={56}
//                         className="object-cover"
//                         sizes="(max-width:768px) 100vw,33vw"
//                         onError={() => {
//                           setImageSrc("/images/dummy-doctor.jpg");
//                         }}
//                     />
//                   </div>

//                   <div>
//                     <h3 className="font-semibold text-lg">
//                       {doctor?.doctor_name}
//                     </h3>

//                     <p className="text-sm opacity-80">
//                       {doctor?.degree}
//                     </p>
//                   </div>
//                 </div>

//                 {/* TEXT */}
//                 <div className="relative z-10 mt-6">
//                   <h2 className="text-2xl font-semibold leading-snug">
//                     Your health is our
//                     <br />
//                     top priority
//                   </h2>

//                   <p className="mt-3 text-sm opacity-80">
//                     Book appointments with trusted
//                     specialists and get personalized
//                     care.
//                   </p>
//                 </div>

//                 {/* FEATURES */}
//                 <div className="relative z-10 space-y-3 text-sm mt-8">
//                   <Feature text="Instant booking confirmation" />

//                   <Feature text="Verified doctors" />

//                   <Feature text="Secure & private" />
//                 </div>
//               </div>

//               {/* RIGHT PANEL */}
//               <div className="p-8 space-y-5">
//                 {!formikRef?.current?.values?.mobile && account_dtls  && <BookingStepper step={step} />}
//                 <Formik<FormValues>
//                   innerRef={formikRef}
//                   initialValues={{
//                     mobile: account_dtls ? account_dtls?.mobile?.toString() : "",
//                     otp: "",
//                     selected_patient: null,
//                     name: "",
//                     age: "",
//                     month: null,
//                     gender_id: null,
//                     doctor_id:doctor?.doctor_id ? doctor?.doctor_id : 0,
//                     patient_type:'new',
//                     day:null,
//                     email:account_dtls ? account_dtls?.email : "",
//                   }}
//                   validationSchema={
//                     step === 1
//                       ? Step1Schema
//                       : step === 2
//                       ? Step2Schema
//                       : Step3Schema
//                   }
//                   onSubmit={(values) => {
//                     if (step === 1) {
//                       bookSendOTP(values);
//                       // setStep(2);
//                       return;
//                     }

//                     if (step === 3) {
//                       createAppointment(values);
//                       return;
//                     }
//                   }}
//                 >
//                   {({
//                     values,
//                     setFieldValue,
//                     isValid,
//                   }) => (
//                     <Form className="space-y-4">
//                       {/* ---------------- STEP 1 ---------------- */}

//                       {step === 1 && (
//                         <>
//                           <h2 className="text-xl font-semibold">
//                             Book Appointment
//                           </h2>

//                           <FormInput
//                             name="mobile"
//                             placeholder="Enter Mobile Number"
//                             formik
//                           />

//                           <button
//                             type="submit"
//                             disabled={
//                               !isValid ||
//                               isPendingSendOTP
//                             }
//                             className="w-full py-3 rounded-full bg-primary text-background
//                             flex items-center justify-center gap-2
//                             disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
//                           >
//                             {isPendingSendOTP && (
//                               <span className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
//                             )}

//                             {isPendingSendOTP
//                               ? "Sending OTP..."
//                               : "Continue"}
//                           </button>
//                         </>
//                       )}

//                       {/* ---------------- STEP 2 ---------------- */}

//                       {step === 2 && (
//                         <OTPSection
//                           mobile={values.mobile}
//                           otp={values.otp}
//                           setOtp={(otp) =>
//                             setFieldValue("otp", otp)
//                           }
//                           onChangeNumber={() => {
//                             setStep(1);
//                           }}
//                           isVerifying={
//                             isPendingVerifyOTP
//                           }
//                           onResend={() => {
//                             bookSendOTP(values);
//                           }}
//                           onOtpComplete={(otp) =>{
//                             handleVerifyOTP(
//                               otp,
//                               values
//                             )}
//                             // setStep(3)
//                           }
//                         />
//                       )}

//                       {/* ---------------- STEP 3 ---------------- */}
//                     {step === 3 && (
//                       <>
//                         <h2 className="text-xl font-semibold">
//                           Patient Details
//                         </h2>

//                         {/* PATIENT TYPE */}
//                         {/* <div className="flex items-center gap-6">
//                           <label className="flex items-center gap-2 cursor-pointer">
//                             <input
//                               type="radio"
//                               name="patient_type"
//                               checked={
//                                 values.patient_type === "existing"
//                               }
//                               onChange={() => {
//                                 setFieldValue(
//                                   "patient_type",
//                                   "existing"
//                                 );

//                                 setFieldValue(
//                                   "selected_patient",
//                                   null
//                                 );

//                                 setFieldValue("name", "");
//                                 setFieldValue("age", "");
//                                 setFieldValue("month", null);
//                                 setFieldValue(
//                                   "gender_id",
//                                   null
//                                 );
//                               }}
//                             />

//                             Existing Patient
//                           </label>

//                           <label className="flex items-center gap-2 cursor-pointer">
//                             <input
//                               type="radio"
//                               name="patient_type"
//                               checked={
//                                 values.patient_type === "new"
//                               }
//                               onChange={() => {
//                                 setFieldValue(
//                                   "patient_type",
//                                   "new"
//                                 );

//                                 setFieldValue(
//                                   "selected_patient",
//                                   null
//                                 );

//                                 setFieldValue("name", "");
//                                 setFieldValue("age", "");
//                                 setFieldValue("month", null);
//                                 setFieldValue(
//                                   "gender_id",
//                                   null
//                                 );
//                               }}
//                             />

//                             New Patient
//                           </label>
//                         </div> */}
//                         {/* PATIENT TYPE */}
//                             <div className="grid grid-cols-2 gap-3">
//                               {[
//                                 {
//                                   label: "Existing Patient",
//                                   value: "existing",
//                                   desc: "Search from saved patients",
//                                 },
//                                 {
//                                   label: "New Patient",
//                                   value: "new",
//                                   desc: "Create a new patient profile",
//                                 },
//                               ].map((item) => {
//                                 const active =
//                                   values.patient_type === item.value;

//                                 return (
//                                   <motion.label
//                                     key={item.value}
//                                     whileTap={{ scale: 0.98 }}
//                                     className={`
//                                       relative overflow-hidden rounded-2xl border p-4 cursor-pointer transition-all
//                                       ${
//                                         active
//                                           ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
//                                           : "border-border bg-background hover:border-primary/40"
//                                       }
//                                     `}
//                                   >
//                                     {/* HIDDEN RADIO */}
//                                     <input
//                                       type="radio"
//                                       name="patient_type"
//                                       value={item.value}
//                                       checked={active}
//                                       onChange={() => {
//                                         setFieldValue(
//                                           "patient_type",
//                                           item.value
//                                         );

//                                         setFieldValue(
//                                           "selected_patient",
//                                           null
//                                         );

//                                         setFieldValue("name", "");
//                                         setFieldValue("age", "");
//                                         setFieldValue("month", null);
//                                         setFieldValue("day", null);
//                                         setFieldValue("gender_id", null);
//                                       }}
//                                       className="hidden"
//                                     />

//                                     {/* ACTIVE GLOW */}
//                                     {active && (
//                                       <motion.div
//                                         layoutId="patientTypeGlow"
//                                         className="absolute inset-0 bg-primary/5"
//                                         transition={{
//                                           type: "spring",
//                                           bounce: 0.2,
//                                           duration: 0.5,
//                                         }}
//                                       />
//                                     )}

//                                     {/* CONTENT */}
//                                     <div className="relative z-10 flex items-start justify-between">
//                                       <div>
//                                         <h3
//                                           className={`font-medium text-sm transition-colors
//                                             ${
//                                               active
//                                                 ? "text-primary"
//                                                 : "text-foreground"
//                                             }
//                                           `}
//                                         >
//                                           {item.label}
//                                         </h3>

//                                         <p className="text-xs text-muted-foreground mt-1">
//                                           {item.desc}
//                                         </p>
//                                       </div>

//                                       {/* CUSTOM RADIO */}
//                                       <div
//                                         className={`
//                                           mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border transition-all
//                                           ${
//                                             active
//                                               ? "border-primary"
//                                               : "border-muted-foreground/40"
//                                           }
//                                         `}
//                                       >
//                                         {active && (
//                                           <motion.div
//                                             initial={{ scale: 0 }}
//                                             animate={{ scale: 1 }}
//                                             className="h-2.5 w-2.5 rounded-full bg-primary"
//                                           />
//                                         )}
//                                       </div>
//                                     </div>
//                                   </motion.label>
//                                 );
//                               })}
//                             </div>

//                         {/* EXISTING PATIENT SELECT */}

//                         {values.patient_type ===
//                         "existing" ? (
//                           <FormSelect
//                             getOptionLabel={(option) =>
//                               option.name
//                             }
//                             getOptionValue={(option) =>
//                               option.id.toString()
//                             }
//                             isClearable={true}
//                             name="selected_patient"
//                             value={values.selected_patient}
//                             options={md_user_data}
//                             placeholder="Search Existing Patient"
//                             formik
//                             setFieldValue={(
//                               field: any,
//                               value: any
//                             ) => {
//                               setFieldValue(field, value);

//                               if (value) {
//                                 const __patient: PatientListDropdown = value;

//                                 setFieldValue("name",__patient.name);
//                                 setFieldValue("age",__patient.age_year);
//                                 setFieldValue(
//                                   "month",__patient.age_month
//                                     ? {
//                                         label:
//                                           __patient.age_month.toString(),
//                                         value:
//                                           __patient.age_month,
//                                       }
//                                     : null
//                                 );

//                                 setFieldValue(
//                                   "day",
//                                   __patient.age_day
//                                     ? {
//                                         label:
//                                           __patient.age_day.toString(),
//                                         value:
//                                           __patient.age_day,
//                                       }
//                                     : null
//                                 );

//                                 setFieldValue(
//                                   "gender_id",
//                                   {
//                                     label: __patient.gender,
//                                     value: __patient.gender,
//                                   }
//                                 );
//                               } else {
//                                 setFieldValue("name", "");
//                                 setFieldValue("age", "");
//                                 setFieldValue("month", null);
//                                 setFieldValue("day", null);
//                                 setFieldValue("gender_id",null);
//                               }
//                             }}
//                           />
//                         ) : (
//                           <FormInput
//                             name="name"
//                             placeholder="Enter Patient Name"
//                             formik
//                           />
//                         )}
//                          <FormInput
//                             name="email"
//                             placeholder="Enter Email"
//                             formik
//                           />

//                         {/* AGE */}
//                         <div className="grid grid-cols-3 gap-4">
//                           <FormInput
//                             name="age"
//                             placeholder="Age Year"
//                             formik
//                           />

//                           <FormSelect
//                             name="month"
//                             value={values.month}
//                             options={monthOptions}
//                             placeholder="Month"
//                             formik
//                             setFieldValue={setFieldValue}
//                           />

//                            <FormSelect
//                             name="day"
//                             value={values.day}
//                             options={dayOptions}
//                             placeholder="Day"
//                             formik
//                             setFieldValue={setFieldValue}
//                           />
//                         </div>

//                         {/* GENDER */}
//                         <FormSelect
//                           name="gender_id"
//                           value={values.gender_id}
//                           options={genderOptions}
//                           placeholder="Gender"
//                           formik
//                           setFieldValue={setFieldValue}
//                           disabled={values.patient_type === "existing" && !!values.selected_patient}
//                         />

//                         {/* SUBMIT */}
//                         <button disabled={isCreateOrderPending}
//                           type="submit"
//                           className="w-full py-3 rounded-full bg-primary text-background
//                           flex items-center justify-center gap-2 cursor-pointer"
//                         >
//                            {isCreateOrderPending && (
//                               <span className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
//                             )}

//                             {isCreateOrderPending
//                               ? "Please Wait..."
//                               : "Confirm Appointment"}
//                         </button>
//                       </>
//                     )}
//                     </Form>
//                   )}
//                 </Formik>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }

// /* ---------------- FEATURE ---------------- */

// function Feature({
//   text,
// }: {
//   text: string;
// }) {
//   return (
//     <div className="flex items-center gap-2">
//       <span className="w-2 h-2 bg-background rounded-full" />
//       {text}
//     </div>
//   );
// }

"use client";

import Cookies from "js-cookie";
import { motion, AnimatePresence } from "framer-motion";
import { IconX, IconCalendarEvent, IconClock } from "@tabler/icons-react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import { useNumberOptions } from "@/hooks/useRangeNumber";
import moment from "moment";
import { useState, useRef, useEffect } from "react";
import OTPSection from "./AppointmentOTPSection";
import { useBookSendOtp } from "@/hooks/useBookSendOTP";
import { useBookOtpVerify } from "@/hooks/useBookOtpVerify";
import { toast } from "sonner";
import { DoctorList } from "@/types/doctor";
import BookingStepper from "./AppBookingStepper";
import { useQuery } from "@tanstack/react-query";
import { userData } from "@/services/apiuserData";
import { PatientListDropdown } from "@/types/patient";
import { useCreateOrder } from "@/hooks/useCreateOrder";
import { useCheckRegAmount } from "@/hooks/useCheckRegAmount"; // ✅ Imported Hook
import { useAuthStore } from "@/store/useAuthStore";
import { useAccountStore } from "@/store/useAccount";
import Image from "next/image";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: any;
  selectedTime: any;
  id: any;
  doctor: DoctorList | undefined;
  schedule_id:number
};

type SelectOption = {
  label: string;
  value: string | number;
  data?: any;
};

type FormValues = {
  mobile: string;
  otp: string;
  email:string;
  selected_patient: PatientListDropdown | null;
  name: string;
  age: string;
  month: SelectOption | null;
  day: SelectOption | null;
  gender_id: SelectOption | null;
  doctor_id:number;
  patient_type: "existing" | "new";
};

const genderOptions = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Others", label: "Others" },
];

const Step1Schema = Yup.object({
  mobile: Yup.string()
    .required("*Phone Is Required!!")
    .matches(/^[0-9]{10}$/, "*Enter valid mobile number"),
  doctor_id: Yup.number().required("*Doctor Id Is Required!!")
});

const Step2Schema = Yup.object({
  otp: Yup.string()
    .length(6, "*OTP must be 6 digits")
    .required("*OTP is required"),
});

const Step3Schema = Yup.object({
  patient_type: Yup.string().required(),
  selected_patient: Yup.object()
    .nullable()
    .when("patient_type", {
      is: "existing",
      then: (schema) => schema.required("*Please select patient"),
    }),
  name: Yup.string().when("patient_type", {
    is: "new",
    then: (schema) => schema.required("*Name Is Required!!"),
  }),
  email: Yup.string().email('*Please provide valid email').required('*Please provide email'),
  age: Yup.string().when("patient_type", {
    is: "new",
    then: (schema) => schema.required("*Age Is Required!!"),
  }),
  gender_id: Yup.object()
    .nullable()
    .when("patient_type", {
      is: "new",
      then: (schema) => schema.required("*Gender Is Required!!"),
    }),
});

export default function AppointmentModal({
  isOpen,
  onClose,
  selectedDate,
  selectedTime,
  id,
  doctor,
  schedule_id = 0
}: Props) {
  const [imageSrc, setImageSrc] = useState(doctor?.doctor_image || "/images/dummy-doctor.jpg");
  
  const setToken = useAuthStore((s) => s.setToken);
  const token = useAuthStore((s) => s.access_token);
  const setAccountDtls = useAccountStore(s => s.setAccountDtls)
  const account_dtls = useAccountStore(s => s.account_dtls)
  const formikRef = useRef<any>(null);
  
  // ✅ Expanded Step state to include Step 4 (Overview)
  const [step, setStep] = useState<1 | 2 | 3 | 4>(account_dtls ? 3 : 1);
  const [patients, setPatients] = useState<PatientListDropdown[]>([]);
  const [isExistingPatient, setIsExistingPatient] = useState(false);
  
  // ✅ State for Fee Summary
  const [feeSummary, setFeeSummary] = useState<{ opd_booking_reg_fees: number, amount: number, tot_amount: number } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(account_dtls ? 3 : 1);
      setFeeSummary(null);
      if(account_dtls){
        formikRef?.current?.setFieldValue(account_dtls?.mobile);
        fetchExistingPatientData();
      }
    }
  }, [isOpen, account_dtls]);

  const fetchExistingPatientData = async () =>{
    try{
        const userResponse = await refetchUserData();
    } catch(err:any){
      console.log(err?.message)
    }
  }

  const monthOptions = useNumberOptions({ start: 0, end: 11 });
  const dayOptions = useNumberOptions({ start: 0, end: 31 });

  const { data:md_user_data, refetch: refetchUserData } = useQuery({
    queryKey: ["userdata"],
    queryFn: () => userData({api_name:`/api/userData`}),
    staleTime: 1000 * 60 * 5,
    enabled: false, 
  });

  const { data:md_account_data, refetch: refetchAccount } = useQuery({
    queryKey: ["user"],
    queryFn: () => userData({api_name:`/api/user`}),
    staleTime: 1000 * 60 * 5,
    enabled: false,
  });

  /* ---------------- MUTATIONS ---------------- */
  const { mutate: mutateCreateOrder, isPending: isCreateOrderPending } = useCreateOrder();
  const { mutate: mutateBookOTPVerify, isPending: isPendingVerifyOTP } = useBookOtpVerify();
  const { mutate: mutateBookSendOTP, isPending: isPendingSendOTP } = useBookSendOtp();
  
  // ✅ Added Mutation for Registration Amount
  const { mutate: checkRegAmount, isPending: isCheckingFee } = useCheckRegAmount();

  /* ---------------- FUNCTIONS ---------------- */
  const bookSendOTP = (data: FormValues) => {
    mutateBookSendOTP(
      {
        api_name: "/api/bookingSendOTP",
        payload: {
          day:0, month:0, gender_id:"", age:0, mobile:data?.mobile,
          doctor_id:data?.doctor_id, name:"", email:data?.email
        },
      },
      {
        onSuccess: (response) => {
          if (response?.suc === 1) {
            toast.success(`OTP has been sent to ${data?.mobile}`);
            setStep(2);
          } else {
            toast.error(response?.msg);
          }
        },
        onError: () => toast.error("Something went wrong, Please try again later"),
      }
    );
  };

  const handleVerifyOTP = (otp: string, values: FormValues) => {
    mutateBookOTPVerify(
      {
        api_name: "/api/bookingOTPVerify",
        payload: { otp, mobile: values.mobile, email:values.email },
      },
      {
        onSuccess: async (response) => {
          if (response?.suc === 1) {
            toast.success("OTP Verified Successfully");
            const userResponse = await refetchUserData();
            if(!userResponse?.error){
              setToken(response?.data?.token);
              const accountResponse = await refetchAccount();
              if(!accountResponse?.error){
                setAccountDtls(accountResponse?.data?.data)
              }
              setStep(3);
            } else {
               toast.error("Failed to fetch patient according to mobile number");
            }
          } else {
            toast.error(response?.msg);
          }
        },
        onError: () => toast.error("Something went wrong, Please try again later"),
      }
    );
  };

  const createAppointment = (values: FormValues) => {
    const payload = {
      mobile: values?.mobile,
      member_id: values.selected_patient?.id || 0,
      name: values.name,
      age: values.age,
      month: values.month?.value || 0,
      day: values.day?.value || 0,
      gender_id: values.gender_id?.value || '',
      appointment_date: moment(selectedDate,"DD/MM/YYYY").format("YYYY-MM-DD"),
      appointment_slot: selectedTime,
      doctor_id: values?.doctor_id,
      schedule_id:schedule_id,
      unit_id:doctor?.unit_id,
      email:values.email
    };

    mutateCreateOrder(
      { api_name: "/api/createOrder", payload },
      {
        onSuccess: (response) => {
          if (response?.suc === 1) {
            const dt:any = { ...account_dtls, email:values?.email };
            setAccountDtls(dt);
            // ✅ Passed the dynamic calculated amount here
            startPayment(feeSummary?.tot_amount || doctor?.online_fees || 0, values, response?.data?.order_id);
          } else {
            toast.warning(response?.msg);
          }
        },
        onError: () => toast.error("Something went wrong, Please try again later"),
      }
    );
  };

  const startPayment = (amount: number, user: FormValues, order_id: string) => {
    const formEl = document.createElement("form");
    formEl.method = "POST";
    formEl.action = "https://api.razorpay.com/v1/checkout/embedded";
    const fields: any = {
      key_id: doctor?.opd_booking_account == "advance" ? process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID :  process.env.NEXT_PUBLIC_RAZORPAY_LIVE_KEY_ID,
      amount: amount * 100,
      currency: "INR",
      order_id,
      name: user.name,
      description: "Doctor Appointment",
      "prefill[name]": user.name,
      "prefill[email]":user.email,
      "prefill[contact]": user.mobile,
      callback_url: `${process.env.NEXT_PUBLIC_PAYMENT_URL}/payemt/store`,
      cancel_url:`${process.env.NEXT_PUBLIC_APP_URL}/main/payment-status/${order_id}`,
    };
    Object.keys(fields).forEach((key) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = fields[key];
      formEl.appendChild(input);
    });
    document.body.appendChild(formEl);
    formEl.submit();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl bg-background/80 backdrop-blur-2xl"
            initial={{ scale: 0.85, opacity: 0, y: 60 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 60 }}
          >
            <button
              onClick={() => {
                setStep(account_dtls ? 3 : 1);
                setPatients([]);
                setIsExistingPatient(false);
                setFeeSummary(null);
                formikRef.current?.resetForm();
                onClose();
              }}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/70"
            >
              <IconX size={18} />
            </button>

            <div className="grid md:grid-cols-2">
              {/* LEFT PANEL */}
              <div className="relative hidden md:flex flex-col justify-between p-6 bg-gradient-to-br from-primary/60 via-primary/50 to-primary text-background">
                <div className="absolute inset-0 opacity-30">
                  <div className="w-72 h-72 bg-background/20 rounded-full blur-3xl absolute -top-10 -left-10" />
                  <div className="w-72 h-72 bg-background/10 rounded-full blur-3xl absolute bottom-0 right-0" />
                </div>

                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-background/50">
                    <Image
                      src={imageSrc}
                      blurDataURL="/images/placeholder.png"
                      alt="doctor"
                      height={56}
                      width={56}
                      className="object-cover"
                      sizes="(max-width:768px) 100vw,33vw"
                      onError={() => setImageSrc("/images/dummy-doctor.jpg")}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{doctor?.doctor_name}</h3>
                    <p className="text-sm opacity-80">{doctor?.degree}</p>
                  </div>
                </div>

                <div className="relative z-10 mt-6">
                  <h2 className="text-2xl font-semibold leading-snug">
                    Your health is our<br />top priority
                  </h2>
                  <p className="mt-3 text-sm opacity-80">
                    Book appointments with trusted specialists and get personalized care.
                  </p>
                </div>

                <div className="relative z-10 space-y-3 text-sm mt-8">
                  <Feature text="Instant booking confirmation" />
                  <Feature text="Verified doctors" />
                  <Feature text="Secure & private" />
                </div>
              </div>

              {/* RIGHT PANEL */}
              <div className="p-8 space-y-5">
                {!formikRef?.current?.values?.mobile && account_dtls && <BookingStepper step={(step > 3 ? 3 : step) as 1 | 2 | 3} />}                <Formik<FormValues>
                  innerRef={formikRef}
                  initialValues={{
                    mobile: account_dtls ? account_dtls?.mobile?.toString() : "",
                    otp: "",
                    selected_patient: null,
                    name: "",
                    age: "",
                    month: null,
                    gender_id: null,
                    doctor_id: doctor?.doctor_id ? doctor?.doctor_id : 0,
                    patient_type: 'new',
                    day: null,
                    email: account_dtls ? account_dtls?.email : "",
                  }}
                  validationSchema={
                    step === 1 ? Step1Schema : step === 2 ? Step2Schema : step === 3 ? Step3Schema : undefined
                  }
                  onSubmit={(values) => {
                    if (step === 1) {
                      bookSendOTP(values);
                      return;
                    }
                    if (step === 3) {
                      // ✅ Check Fee Before Proceeding to Step 4
                      checkRegAmount(
                        {
                          api_name: "/api/ckApplyRegAmount",
                          payload: {
                            member_id: values.selected_patient?.id || 0,
                            doctor_id: values.doctor_id,
                          },
                        },
                        {
                          onSuccess: (res) => {
                            console.log(res)
                            if (res.suc === 1) {
                              setFeeSummary(res.data);
                              setStep(4);
                            } else {
                              console.log(res)
                              toast.error(res.msg || "Unable to calculate fees at this moment.");
                            }
                          },
                          onError: (error) => {
      console.log("❌ ERROR RESPONSE:", error);
      toast.error("Error connecting to server to calculate fees.");
    },
                        }
                      );
                      return;
                    }
                    if (step === 4) {
                      createAppointment(values);
                      return;
                    }
                  }}
                >
                  {({ values, setFieldValue, isValid }) => (
                    <Form className="space-y-4">
                      
                      {/* ---------------- STEP 1 ---------------- */}
                      {step === 1 && (
                        <>
                          <h2 className="text-xl font-semibold">Book Appointment</h2>
                          <FormInput name="mobile" placeholder="Enter Mobile Number" formik />
                          <button
                            type="submit"
                            disabled={!isValid || isPendingSendOTP}
                            className="w-full py-3 rounded-full bg-primary text-background flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                          >
                            {isPendingSendOTP && <span className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />}
                            {isPendingSendOTP ? "Sending OTP..." : "Continue"}
                          </button>
                        </>
                      )}

                      {/* ---------------- STEP 2 ---------------- */}
                      {step === 2 && (
                        <OTPSection
                          mobile={values.mobile}
                          otp={values.otp}
                          setOtp={(otp) => setFieldValue("otp", otp)}
                          onChangeNumber={() => setStep(1)}
                          isVerifying={isPendingVerifyOTP}
                          onResend={() => bookSendOTP(values)}
                          onOtpComplete={(otp) => handleVerifyOTP(otp, values)}
                        />
                      )}

                      {/* ---------------- STEP 3 ---------------- */}
                      {step === 3 && (
                        <>
                          <h2 className="text-xl font-semibold">Patient Details</h2>
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { label: "Existing Patient", value: "existing", desc: "Search from saved patients" },
                              { label: "New Patient", value: "new", desc: "Create a new patient profile" },
                            ].map((item) => {
                              const active = values.patient_type === item.value;
                              return (
                                <motion.label
                                  key={item.value}
                                  whileTap={{ scale: 0.98 }}
                                  className={`relative overflow-hidden rounded-2xl border p-4 cursor-pointer transition-all ${active ? "border-primary bg-primary/10 shadow-lg shadow-primary/10" : "border-border bg-background hover:border-primary/40"}`}
                                >
                                  <input
                                    type="radio"
                                    name="patient_type"
                                    value={item.value}
                                    checked={active}
                                    onChange={() => {
                                      setFieldValue("patient_type", item.value);
                                      setFieldValue("selected_patient", null);
                                      setFieldValue("name", "");
                                      setFieldValue("age", "");
                                      setFieldValue("month", null);
                                      setFieldValue("day", null);
                                      setFieldValue("gender_id", null);
                                    }}
                                    className="hidden"
                                  />
                                  {active && (
                                    <motion.div layoutId="patientTypeGlow" className="absolute inset-0 bg-primary/5" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                                  )}
                                  <div className="relative z-10 flex items-start justify-between">
                                    <div>
                                      <h3 className={`font-medium text-sm transition-colors ${active ? "text-primary" : "text-foreground"}`}>{item.label}</h3>
                                      <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                                    </div>
                                    <div className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border transition-all ${active ? "border-primary" : "border-muted-foreground/40"}`}>
                                      {active && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-2.5 w-2.5 rounded-full bg-primary" />}
                                    </div>
                                  </div>
                                </motion.label>
                              );
                            })}
                          </div>

                          {values.patient_type === "existing" ? (
                            <FormSelect
                              getOptionLabel={(option) => option.name}
                              getOptionValue={(option) => option.id.toString()}
                              isClearable={true}
                              name="selected_patient"
                              value={values.selected_patient}
                              options={md_user_data}
                              placeholder="Search Existing Patient"
                              formik
                              setFieldValue={(field: any, value: any) => {
                                setFieldValue(field, value);
                                if (value) {
                                  const __patient: PatientListDropdown = value;
                                  setFieldValue("name", __patient.name);
                                  setFieldValue("age", __patient.age_year);
                                  setFieldValue("month", __patient.age_month ? { label: __patient.age_month.toString(), value: __patient.age_month } : null);
                                  setFieldValue("day", __patient.age_day ? { label: __patient.age_day.toString(), value: __patient.age_day } : null);
                                  setFieldValue("gender_id", { label: __patient.gender, value: __patient.gender });
                                } else {
                                  setFieldValue("name", "");
                                  setFieldValue("age", "");
                                  setFieldValue("month", null);
                                  setFieldValue("day", null);
                                  setFieldValue("gender_id", null);
                                }
                              }}
                            />
                          ) : (
                            <FormInput name="name" placeholder="Enter Patient Name" formik />
                          )}
                          
                          <FormInput name="email" placeholder="Enter Email" formik />

                          <div className="grid grid-cols-3 gap-4">
                            <FormInput name="age" placeholder="Age Year" formik />
                            <FormSelect name="month" value={values.month} options={monthOptions} placeholder="Month" formik setFieldValue={setFieldValue} />
                            <FormSelect name="day" value={values.day} options={dayOptions} placeholder="Day" formik setFieldValue={setFieldValue} />
                          </div>
                          
                          <FormSelect name="gender_id" value={values.gender_id} options={genderOptions} placeholder="Gender" formik setFieldValue={setFieldValue} disabled={values.patient_type === "existing" && !!values.selected_patient} />

                          <button 
                            disabled={isCheckingFee || !isValid}
                            type="submit"
                            className="w-full py-3 rounded-full bg-primary text-background flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                          >
                            {isCheckingFee && <span className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />}
                            {isCheckingFee ? "Processing..." : "View Summary"}
                          </button>
                        </>
                      )}

                      {/* ---------------- STEP 4: BOOKING SUMMARY ---------------- */}
                      {step === 4 && feeSummary && (
                        <div className="animate-in fade-in zoom-in duration-300">
                          <h2 className="text-xl font-semibold mb-6">Booking Summary</h2>
                          
                          <div className="bg-[#f8fafc] border border-gray-100 rounded-2xl p-6 space-y-5 shadow-sm">
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-gray-500 flex items-center gap-2"><IconCalendarEvent size={18} /> Date</span>
                              <span className="font-semibold text-gray-800">{selectedDate}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-gray-500 flex items-center gap-2"><IconClock size={18} /> Time</span>
                              <span className="font-semibold text-gray-800">{selectedTime}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-gray-500">Patient</span>
                              <span className="font-semibold text-gray-800">{values.name || "-"}</span>
                            </div>

                            <hr className="border-gray-200" />

                            <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Consultation Fee</span>
                                <span className="font-medium text-gray-800">₹{feeSummary.amount}</span>
                              </div>
                              
                              {feeSummary.opd_booking_reg_fees > 0 && (
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-500">Registration Fee</span>
                                  <span className="font-medium text-gray-800">₹{feeSummary.opd_booking_reg_fees}</span>
                                </div>
                              )}
                            </div>

                            <div className="bg-primary/10 -mx-6 -mb-6 p-6 rounded-b-2xl mt-4 border-t border-primary/20">
                              <div className="flex justify-between items-center">
                                <span className="font-semibold text-[#0b2a5b]">Total Payable</span>
                                <span className="text-xl font-bold text-primary">₹{feeSummary.tot_amount}</span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-8 flex gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(3)}
                              className="w-1/3 py-3 rounded-full border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
                            >
                              Back
                            </button>
                            <button
                              type="submit"
                              disabled={isCreateOrderPending}
                              className="w-2/3 py-3 rounded-full bg-primary text-background flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 shadow-md hover:shadow-lg transition-all"
                            >
                              {isCreateOrderPending && <span className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />}
                              {isCreateOrderPending ? "Processing..." : "Confirm & Pay"}
                            </button>
                          </div>
                        </div>
                      )}

                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 bg-background rounded-full" />
      {text}
    </div>
  );
}