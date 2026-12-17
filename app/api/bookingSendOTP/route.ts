import { appointmentSchema } from "@/schemas/bookingOTPSchema";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ✅ Validate using Yup
    const validatedData = await appointmentSchema.validate(body, {
      abortEarly: false,
    });

    const externalResponse = await fetch(
      `${process.env.EXTERNAL_API_URL_DEDUPLICATE}bookingOTPSend`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedData),
      }
    );

    const data = await externalResponse.json();

    return NextResponse.json(data, {
      status: data?.suc === 1 ? 200 : 500,
    });

  } catch (error: any) {
    // ✅ Handle Yup validation errors properly
    if (error.name === "ValidationError") {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: error.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: error?.message,
      },
      { status: 500 }
    );
  }
}