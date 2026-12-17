import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ eq_id: string }> }
) {
  try {
        const { eq_id } = await params; 
        const filePath = path.join(process.cwd(), "data", "equipment.json");
        const content = await fs.readFile(filePath, "utf8");
        const data = JSON.parse(content);
        
        // Find the specific equipment by ID
        const filteredData = data.find((item: any) => item.id === Number(eq_id));
        
        return NextResponse.json({ suc: 1, msg: "Success", data: filteredData }, {
          headers: {
            "Cache-Control": "no-store",
          },
        });

  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { msg: "Unable to read file", suc: 0, data: null },
      { status: 500 }
    );
  }
}