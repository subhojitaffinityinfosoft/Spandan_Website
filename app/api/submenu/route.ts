
import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {  id } = body;
    // Send payload to external API
    const filePath = path.join(process.cwd(), "data", "submenu.json");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);
    const filteredSubMenu  = data.find(item => item.id === id);
    console.log("filteredSubMenu");
    console.log(filteredSubMenu);
    return NextResponse.json({suc:1,msg:"Success",data:filteredSubMenu}, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}