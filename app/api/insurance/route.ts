// import { NextResponse } from "next/server"

// export async function GET() {
//   try {

//     const res = await fetch(`${process.env.EXTERNAL_API_URL}insurance`)

//     if (!res.ok) {
//       return NextResponse.json(
//         { message: "Failed to fetch Insurance Partner" },
//         { status: 500 }
//       )
//     }

//     const data = await res.json()

//     if(data?.suc == 1){
//         return NextResponse.json(data?.data)
//     }
//     else{
//         return NextResponse.json(
//             { message: "Server error",data:null },
//             { status: 400 }
//         ) 
//     }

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
    const filePath = path.join(process.cwd(), "data", "insurance.json");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);
    return NextResponse.json({suc:1,msg:"Success",data:data}, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { msg: "Unable to read file",suc:0,data:[] },
      { status: 500 }
    );
  }
}