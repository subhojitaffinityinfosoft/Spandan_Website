import { AllDepartment } from "@/types/unitDetails";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }>}
) {
  try {
    const depts = await params;
    const dept_id = depts.id
    const res = await fetch(
      `${process.env.EXTERNAL_API_URL}department`
    );

    if (!res.ok) {
      return NextResponse.json(
        { message: "Failed to fetch Department" },
        { status: 500 }
      );
    }

    const data = await res.json();

    if (data?.suc == 1) {
      const dept_dtls = data?.data.find((el:AllDepartment) => el.id == Number(dept_id));  
      return NextResponse.json(dept_dtls);
    } else {
      return NextResponse.json(
        { message: "Server error" },
        { status: 400 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}