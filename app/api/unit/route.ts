import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";
export async function GET(
 request: NextRequest
) {
  try {
    // const { unit_type_id } = await params;
     const unit_type_id = request.nextUrl.searchParams.get("unit_type_id");
     console.log("unit_type_id")
     console.log(unit_type_id)
    const filePath = path.join(process.cwd(), "data", "unit.json");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);
    // console.log(data)
    const filteredData  = data.filter(item => item.unit_type_id === Number(unit_type_id));
     const groupedData = filteredData.reduce((acc, item) => {
            const key = item.state_name;

            if (!acc[key]) {
                acc[key] = [];
            }

            acc[key].push(item);

            return acc;
        }, {});
    return NextResponse.json({suc:1,msg:"Success",data:groupedData}, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch(err) {
    console.log(err?.message)
    return NextResponse.json(
      { msg: "Unable to read file",suc:0,data:[] },
      { status: 500 }
    );
  }
}