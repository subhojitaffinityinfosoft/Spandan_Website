// import { NextResponse } from "next/server"
// export async function GET() {
//   try {

//     const res = await fetch(`${process.env.EXTERNAL_API_URL}dashboardMenu`)

//     if (!res.ok) {
//       return NextResponse.json(
//         { message: "Failed to fetch menu" },
//         { status: 500 }
//       )
//     }

//     const data = await res.json()

//     return NextResponse.json(data)

//   } catch (error) {

//     return NextResponse.json(
//       { message: "Server error" },
//       { status: 500 }
//     )

//   }
// }

import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "data", "dashboardMenu.json");

    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to read file" },
      { status: 500 }
    );
  }
}