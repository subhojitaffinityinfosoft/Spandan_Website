import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) {
        return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
        );
    }
    const body = await req.json();
    // console.log(body);
    const externalResponse = await fetch(
    `${process.env.EXTERNAL_API_URL_DEDUPLICATE}bookingCancel`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );
    console.log(externalResponse  )
    const data = await externalResponse.json();
    console.log(data)

    return NextResponse.json(data,{
      status: data?.suc === 1 ? 200 : 500,
    });

  } catch (error: any) {
    console.log(error)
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
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message,
      },
      { status: 500 }
    );
  }
}