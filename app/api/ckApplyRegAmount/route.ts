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
    const targetUrl = `${process.env.EXTERNAL_API_URL_DEDUPLICATE}ckApplyRegAmount`;

    console.log("=== NEW API CALL DEBUG ===");
    console.log("1. TARGET URL:", targetUrl);
    console.log("2. TOKEN:", token);
    console.log("3. PAYLOAD BODY:", body);

    const externalResponse = await fetch(targetUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );
    
    const data = await externalResponse.json();

    console.log("4. EXTERNAL API RESPONSE:", data);

    return NextResponse.json(data, {
      status: 200,
    });

  } catch (error: any) {
    console.error("API ROUTE CATCH ERROR:", error?.message);
    return NextResponse.json(
      {
        success: false,
        message: error?.message,
      },
      { status: 500 }
    );
  }
}