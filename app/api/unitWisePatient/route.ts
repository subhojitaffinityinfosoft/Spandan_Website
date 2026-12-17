import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {  unit_id } = body;
    const filePath = path.join(process.cwd(), "data", "unitWisePatient.json");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);
    const myData = data.filter(item => item.unit_id === Number(unit_id));
    return NextResponse.json({suc:1,msg:"Success",data:myData}, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
    // const externalResponse = await fetch(
    //   `${process.env.EXTERNAL_API_URL}unitWisePatient`,
    //   {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({unit_id}),
    //   }
    // );
    // const data = await externalResponse.json();
    // return NextResponse.json({...data}, { status: data?.suc == 1 ? 200 : 500 });
    
  } catch (error) {
    return NextResponse.json(
       { msg: "Unable to read file",suc:0,data:[] },
      { status: 500 }
    );
  }
}