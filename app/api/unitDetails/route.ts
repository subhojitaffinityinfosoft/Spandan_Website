import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {  unit_id } = body;
    console.log("UNIT_ID")
    console.log(unit_id)
    const filePath = path.join(process.cwd(), "data", "unitDetails.json");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);
    console.log("HSUSHUSH")
    console.log(data)
    const filteredData  = data.find(item => item.id === Number(unit_id));
    let all_department =[];
    const filePath_department = path.join(process.cwd(), "data", "unitWiseDepartment.json");
    const content_department = await fs.readFile(filePath_department, "utf8");
    const data_department = JSON.parse(content_department);
    all_department  = data_department.filter(item => item.unit_id === Number(unit_id));
    return NextResponse.json({suc:1,msg:"Success","data": {"unit_details":filteredData,"all_department":all_department}}, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        "suc": 0,
        "msg": "Error",
        "data": []
      },
      { status: 500 }
    );
  }
}