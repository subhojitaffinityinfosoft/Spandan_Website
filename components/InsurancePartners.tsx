"use client";

import { InsurancePartner } from "@/types/InsurancePartners";
import Image from "next/image";

type Props = {
    data:InsurancePartner[]
}
// Build dynamic rows (auto 3–4–4–3 style)
function buildRows(data: InsurancePartner[]) {
  if (!data || data.length === 0) return [];

  const rows = [];
  const maxPerRow = 4;

  for (let i = 0; i < data.length; i += maxPerRow) {
    rows.push(data.slice(i, i + maxPerRow));
  }

  return rows;
}

// Centering logic
function getStartCol(len:number) {
  if (len === 3) return "col-start-2";
  if (len === 2) return "col-start-2";
  if (len === 1) return "col-start-2";
  return "";
}

function LogoCard({ item }: { item: InsurancePartner }) {
  return (
    <div className="relative flex items-center justify-center h-20 w-40 bg-background rounded-lg  hover:shadow-md transition duration-300">
      {/* <Image
        src={item.file_path}
        alt={item.ins_name}
        fill
        className="object-contain p-2"
      /> */}
      <Image
        src={item.file_path}
        alt={item.ins_name}
        fill
        sizes="(max-width: 640px) 120px, (max-width: 1024px) 140px, 160px"
        className="object-contain p-2"
      />
    </div>
  );
}
export default function InsurancePartners({ data = [] }: Props) {
  const rows = buildRows(data);

  return (
    <div className="max-w-6xl mx-auto mt-10 space-y-8">
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="flex flex-wrap justify-center gap-6"
        >
          {row.map((item, i) => (
            <LogoCard key={i} item={item} />
          ))}
        </div>
      ))}
    </div>
  );
}
