import { NextResponse } from "next/server"

export async function GET() {
  try {

    const res = await fetch(`${process.env.EXTERNAL_API_URL}unitType`)

    if (!res.ok) {
      return NextResponse.json(
        { message: "Failed to fetch unit details" },
        { status: 500 }
      )
    }

    const data = await res.json()

    return NextResponse.json(data)

  } catch (error) {

    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    )

  }
}