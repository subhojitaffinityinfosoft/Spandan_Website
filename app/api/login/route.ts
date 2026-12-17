import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mobile, otp } = body;

    const externalResponse = await fetch(
      `${process.env.EXTERNAL_API_URL_DEDUPLICATE}login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mobile, otp }),
      }
    );

    const data = await externalResponse.json();

    const response = NextResponse.json(
      { ...data },
      { status: data?.suc == 1 ? 200 : 500 }
    );

    // ✅ Store token in secure cookie
    if (data?.data?.access_token) {
      response.cookies.set("access_token", data?.data?.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24, // 1 day
      });
    }

    return response;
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