import Image from "next/image";
import Link from "next/link";
import { encryptParam } from "@/lib/routeCrypto";
import { usePathname } from "next/navigation";
interface Department {
  id: number;
  dep_name: string;
  dep_image_Url: string;
  short_desc: string;
}

interface DepartmentCardProps {
  item: Department;
  unitId?: string;
  unitName?: string;
}

export default function DepartmentCardSliderItem({
  item,
  unitId,
  unitName,
}: DepartmentCardProps) {
  const pathname = usePathname();
  const firstSegment = pathname.split('/')[1];
  let targetRoute = "spandan-hospital"; // Default
  
  if (firstSegment.startsWith("spandan_")) { targetRoute = firstSegment; } 
  else if (firstSegment === "diagnostic") { targetRoute = "spandan-diagnostic"; } 
  else if (firstSegment === "ppp") { targetRoute = "spandan-ppp"; }

  const href = unitId ? `/${targetRoute}/${unitName}/${unitId}/department/${item.dep_name}/${encryptParam(item.id)}`: `/department/${item.dep_name}/${encryptParam(item.id)}`;

  return (
    <div className="group bg-background rounded-md px-[30px] pt-[30px] pb-[31px] w-full flex flex-col justify-between min-h-[370px] hover:shadow-xl transition duration-300">
      <div>
        <div className="relative w-20 h-20 rounded-full flex items-center justify-center overflow-hidden mb-6 bg-gray-100">
          <div className="absolute inset-0 bg-[#3b2a7a] -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />

          <Image
            src={item.dep_image_Url}
            alt={item.dep_name}
            width={40}
            height={40}
            className="relative z-10 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert"
          />
        </div>

        <Link
          href={href}
          className="text-[24px] font-medium text-[#0b2a5b] mt-[10px]"
        >
          {item.dep_name}
        </Link>

        <p className="text-[#5a6b85] text-sm leading-relaxed mt-[20px] mb-6 line-clamp-3 min-h-[72px]">
          {item.short_desc}
        </p>
      </div>

      <Link
        href={href}
        className="text-[#0b2a5b] font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
      >
        View More →
      </Link>
    </div>
  );
}