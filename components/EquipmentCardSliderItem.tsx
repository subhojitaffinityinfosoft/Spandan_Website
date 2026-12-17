import Image from "next/image";
import Link from "next/link";
import { encryptParam } from "@/lib/routeCrypto";
import { usePathname } from "next/navigation";

interface Equipment {
  id: number;
  name: string;
  file_path: string;
  title: string | null;
  desc: string | null;
}

interface EquipmentCardProps {
  item: Equipment;
  unitId?: string;
  unitName?: string;
}

export default function EquipmentCardSliderItem({
  item,
  unitId,
  unitName,
}: EquipmentCardProps) {
  const safeName = item.name.trim().replace(/\s+/g, "-").toLowerCase();
  const pathname = usePathname();
  const firstSegment = pathname.split('/')[1];
  let targetRoute = "spandan-hospital"; // Default
  
  if (firstSegment.startsWith("spandan_")) { targetRoute = firstSegment; } 
  else if (firstSegment === "diagnostic") { targetRoute = "spandan-diagnostic"; } 
  else if (firstSegment === "ppp") { targetRoute = "spandan-ppp"; }
  const href = unitId 
    ? `/${targetRoute}/${unitName}/${unitId}/equipment/${safeName}/${encryptParam(item.id)}`
    : `/equipment/${safeName}/${encryptParam(item.id)}`;

  return (
    <div className="group bg-background rounded-md px-[30px] pt-[30px] pb-[31px] w-full flex flex-col justify-between min-h-[370px] hover:shadow-xl transition duration-300">
      <div>
        <div className="relative w-20 h-20 rounded-full flex items-center justify-center overflow-hidden mb-6 bg-gray-100">
          <div className="absolute inset-0 bg-[#3b2a7a] -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
          
          <Image
            src={item.file_path || "/images/logo.png"}
            alt={item.name}
            fill
            unoptimized={true}
            className="relative z-10 object-cover transition-all duration-300 group-hover:brightness-0 group-hover:invert"
          />
        </div>

        <Link
          href={href}
          className="text-[24px] font-medium text-[#0b2a5b] mt-[10px]"
        >
          {item.name}
        </Link>

        {/* If title is null, we strip HTML from desc and show a snippet, or show title if it exists */}
        <div 
          className="text-[#5a6b85] text-sm leading-relaxed mt-[20px] mb-6 line-clamp-3 min-h-[72px]"
          dangerouslySetInnerHTML={{ __html: item.title || item.desc || "" }}
        />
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