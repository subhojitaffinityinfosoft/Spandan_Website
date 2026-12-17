import { cookies } from "next/headers";
import { NextResponse } from "next/server";
// import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    return NextResponse.json({
      access_token: token
    });

  } catch (error) {
    console.error("ME API ERROR:", error);
    return NextResponse.json(
      { access_token: null, message: "Something went wrong" },
      { status: 500 }
    );
  }
}