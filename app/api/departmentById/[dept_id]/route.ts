// // app/api/userWiseAppointment/route.ts

// import { cookies } from "next/headers";
// import { NextResponse } from "next/server";


// export async function GET(
//   request: Request,
//   { params }: { params: Promise<{ dept_id: string }> }
// ) {
//   try {
//     const { dept_id } = await params;
//     const cookieStore = await cookies();
//     let token = cookieStore.get("access_token")?.value;
//     const res = await fetch(
//       `${process.env.EXTERNAL_API_URL}departmentById`,
//       {
//         method: "POST",
//         body: JSON.stringify({  id:dept_id }),
//         headers: {
//           Authorization: token ? `Bearer ${token}` : "",
//           "Content-Type": "application/json",
//         },
//       }
//     );
//     const data = await res.json();
//     if (!res.ok) {
//       return NextResponse.json(
//         { message: "Failed to fetch Department" },
//         { status: res.status }
//       );
//     }

//     const response = NextResponse.json(data.data);
//     return response;

//   } catch (error) {
//     console.error("API ERROR:", error);

//     return NextResponse.json(
//       { message: "Server error" },
//       { status: 500 }
//     );
//   }
// }

// app/api/userWiseAppointment/route.ts

import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ dept_id: string }> }
) {
  try {
        const { dept_id } = await params; 
        const filePath = path.join(process.cwd(), "data", "department.json");
        const content = await fs.readFile(filePath, "utf8");
        const data = JSON.parse(content);
        const filteredData  = data.find(item => (item.id === Number(dept_id)));
        return NextResponse.json({suc:1,msg:"Success",data:filteredData}, {
          headers: {
            "Cache-Control": "no-store",
          },
        });

  } catch (error) {
    console.error("API ERROR:", error);

    return NextResponse.json(
      { msg: "Unable to read file",suc:0,data:null },
      { status: 500 }
    );
  }
}