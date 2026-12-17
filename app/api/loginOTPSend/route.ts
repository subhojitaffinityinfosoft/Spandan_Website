import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {  mobile } = body;
    // Send payload to external API
    const externalResponse = await fetch(
      `${process.env.EXTERNAL_API_URL_DEDUPLICATE}loginOnly`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({mobile}),
      }
    );

    console.log(externalResponse);
    const data = await externalResponse.json();
    return NextResponse.json({...data}, { status: 200 });
    

  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}