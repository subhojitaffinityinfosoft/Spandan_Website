import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { unit_id, service_id } = body;

    const filePath = path.join(process.cwd(), "data", "unitWiseServiceDoctor.json");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);

    // Filter by BOTH unit_id and service_id
    const filteredData = data.filter((item: any) => 
      item.md_unit_id === unit_id && item.md_service_id === service_id
    );

    // Extract only the inner "doctor" object so the DoctorSlider component works smoothly
    const doctors = filteredData.map((item: any) => item.doctor);

    return NextResponse.json({ suc: 1, msg: "Success", data: doctors }, {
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