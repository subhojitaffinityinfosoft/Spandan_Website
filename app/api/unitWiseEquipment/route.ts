import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const unit_id = body.unit_id;

    const filePath = path.join(process.cwd(), "data", "Equipment.json");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);

    // Filter equipment to match the requested unit_id
    const filteredData = data.filter((item: any) => item.md_unit_id === unit_id);

    return NextResponse.json({ suc: 1, msg: "Success", data: filteredData }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { msg: "Unable to read file", suc: 0, data: [] },
      { status: 500 }
    );
  }
}