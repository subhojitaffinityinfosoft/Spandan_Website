import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, phone,otp } = body;

    // Send payload to external API
    const externalResponse = await fetch(
      `${process.env.EXTERNAL_API_URL_DEDUPLICATE}callbackOtpVerify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          otp
        }),
      }
    );

    const data = await externalResponse.json();

    return NextResponse.json({
      success: true,
      message: "Lead submitted successfully",
      externalData: data,
    });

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