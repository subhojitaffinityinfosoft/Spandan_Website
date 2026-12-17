// app/api/userWiseAppointment/route.ts

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  try {

    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const res = await fetch(
      `${process.env.EXTERNAL_API_URL_DEDUPLICATE}userData`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { message: "Failed to fetch patient list that are mapped to this phone number" },
        { status: res.status }
      );
    }

    if (data?.suc === 1) {
      return NextResponse.json(data?.data || []);
    }

    return NextResponse.json(
      { message: "Server error" },
      { status: 400 }
    );

  } catch (error) {

    console.error("API ERROR:", error);

    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}