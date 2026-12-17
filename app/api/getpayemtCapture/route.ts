// app/api/userWiseAppointment/route.ts

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    let token = cookieStore.get("access_token")?.value;

    const body = await req.json();
    const { razorpay_payment_id } = body;

    const res = await fetch(
      `${process.env.EXTERNAL_API_URL}getpayemtCapture`,
      {
        method: "POST",
        body: JSON.stringify({ razorpay_payment_id }),
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
          "Content-Type": "application/json",
        },
      }
    );
    const data = await res.json();
    console.log(res);
    if (!res.ok) {
      return NextResponse.json(
        { message: "Failed to fetch Service" },
        { status: res.status }
      );
    }

    // create response
    const response = NextResponse.json(data.data);

    // 🔑 if backend sends token and cookie doesn't exist
    if (!token && data?.data?.token_data) {
      response.cookies.set("access_token", data?.data?.token_data, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        sameSite: "lax",
      });
    }

    return response;

  } catch (error) {
    console.error("API ERROR:", error);

    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}