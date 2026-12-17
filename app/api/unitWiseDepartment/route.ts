// app/api/unit/route.ts

import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export async function GET(req: NextRequest) {
    try {
    const unit_id = req.nextUrl.searchParams.get("unit_id");
    const filePath = path.join(process.cwd(), "data", "unitWiseDepartment.json");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);
    const myData = data.filter(item => item.unit_id === Number(unit_id));
    return NextResponse.json({suc:1,msg:"Success",data:myData}, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
    // const res = await fetch(`${process.env.EXTERNAL_API_URL}unitWiseDepartment?unit_id=${unit_id}`)
    // if (!res.ok) {
    //   return NextResponse.json(
    //     { message: "Failed to fetch Unit Wise Menu" },
    //     { status: 500 }
    //   )
    // }

    // const data = await res.json()
    // if(data?.suc == 1){
    //     return NextResponse.json(data?.data)
    // }
    // else{
    //     return NextResponse.json(
    //         { message: "Server error" },
    //         { status: 400 }
    //     ) 
    // }
     } catch (error) {

    return NextResponse.json(
        { msg: "Unable to read file",suc:0,data:[] },
      { status: 500 }
    )

  }
}