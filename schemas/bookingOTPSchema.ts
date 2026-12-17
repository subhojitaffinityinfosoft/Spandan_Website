import * as yup from "yup"

export const bookingOTPSchema = yup
    .object({
        // name: yup
        //     .string().optional(),
            // .trim()
            // .min(2, "Name must be at least 2 characters")
            // .required("Name is required"),

        mobile: yup
            .string()
            .matches(/^[0-9]{10}$/, "Mobile must be exactly 10 digits")
            .required("Mobile is required"),

        // age: yup
        //     .number()
        //     .typeError("Age must be a number")
        //     .min(0, "Age cannot be negative")
        //     .max(120, "Age seems invalid")
        //     .required("Age is required"),

        // gender_id: yup
        //     .string()
        //     .typeError("Gender is required")
        //     .oneOf(["Male", "Female", "Others"], "Invalid gender value")
        //     .required("Gender is required"),

        otp: yup
            .string()
            .matches(/^[0-9]{4,6}$/, "OTP must be 4 to 6 digits")
            .required("OTP is required"),

        // id: yup
        //     .string()
        //     .typeError("ID must be a string").optional(),
            // .required("ID is required"),

        // month: yup.string().optional(),

        // appointment_date: yup
        //     .string()
        //     .required("Appointment date is required")
        //     .matches(
        //         /^\d{4}-\d{2}-\d{2}$/,
        //         "Date must be in YYYY-MM-DD format"
        //     ),

        // appointment_slot: yup
        //     .string()
        //     .trim()
        //     .required("Appointment slot is required"),

        // doctor_id: yup
        //     .number()
        //     .typeError("Doctor ID must be a number")
        //     .required("Doctor ID is required"),
    })
    .noUnknown(true, "Unknown fields are not allowed")

export const appointmentSchema = yup.object().shape({
  name: yup.string().optional(),
  mobile: yup.string().required("*please provide the mobile number").matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  age: yup.number().typeError("Age must be a number").min(0, "Age cannot be negative").max(120, "Invalid age").optional(),
  month: yup.number().min(0, "Month cannot be negative").max(12, "Month cannot exceed 12").optional(),
  day: yup.number().min(0, "Day cannot be less than 1").max(31, "Month cannot exceed 31").optional(),
  gender_id: yup
  .string()
  .nullable()
  .transform((value) => (value === "" ? null : value))
  .oneOf(
    ["Male", "Female", "Other", null],
    "Invalid gender"
  ),
  // otp: yup.string().nullable(), // optional
  // appointment_date: yup.date().min(new Date(), "Date cannot be in the past"),
  // appointment_slot: yup.string().required("Appointment slot is required"),
  doctor_id: yup.number().typeError("Doctor ID must be a number").required("Doctor ID is required"),
  // id: yup.number()
  //   .typeError("ID must be a number")
  //   .required("ID is required"),
});