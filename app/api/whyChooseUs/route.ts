import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "data", "whyChooseUs.json");

    const content = await fs.readFile(filePath, "utf8");
    const jsonData = JSON.parse(content);

    // ✅ Wrap the parsed JSON in a { data: ... } object
    return NextResponse.json(
      { data: jsonData }, 
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { message: "Unable to read file", data: [] },
      { status: 500 }
    );
  }
}