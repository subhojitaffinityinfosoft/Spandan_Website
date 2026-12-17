import { bookingOTPSchema } from "@/schemas/bookingOTPSchema";
import { NextResponse } from "next/server";
export async function POST(req: Request) {
  try {
    // ✅ 1. Parse JSON safely
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON" },
        { status: 400 }
      );
    }

    // ✅ 2. Validate using Yup
    let validatedData;
    try {
      validatedData = await bookingOTPSchema.validate(body, {
        abortEarly: false,   // show all errors
        stripUnknown: true,  // remove extra fields
      });
    } catch (err: any) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation error",
          errors: err.errors,
        },
        { status: 400 }
      );
    }

    // ✅ 3. Use ONLY validated data
    const {
      // name,
      mobile,
      // age,
      // gender_id,
      // id,
      // month,
      // appointment_date,
      // appointment_slot,
      // doctor_id,
      otp,
    } = validatedData;


    // ✅ 4. Call external API
    const externalResponse = await fetch(
      `${process.env.EXTERNAL_API_URL_DEDUPLICATE}bookingOTPVerify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile,
          otp,
        }),
      }
    );

    const data = await externalResponse.json();
     const response = NextResponse.json(
       {...data},
      { status: data?.suc == 1 ? 200 : 500 }
    );
     if (data?.data?.token) {
      response.cookies.set("access_token", data?.data?.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
    }
    return response

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}