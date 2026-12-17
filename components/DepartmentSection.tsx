// app/components/DepartmentSection.tsx
import { AllDepartment } from "@/types/unitDetails";
import Image from "next/image";
import Link from "next/link";

type DepartmentProps = {
  department: AllDepartment;
  unitName?: string;
};

export default function DepartmentSection({
  department,
  unitName,
}: DepartmentProps) {
  const imageUrl = department.dep_banner_image_Url || department.dep_image_Url || "/images/logo.png";
  const title = department.dep_name;
  const cleanUnitName = unitName ? decodeURIComponent(unitName).replace(/-/g, ' ') : '';

  return (
    <>
      {/* 🔹 Hero Banner with Breadcrumbs */}
      <section className="relative mt-[80px] w-full h-[300px] md:h-[350px] overflow-hidden">
        <Image
          src="/images/doctorteam.png" 
          alt="Doctors"
          fill
          priority
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#bee1e6_0%,#bee1e600_100%)]"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <h1 className="text-3xl md:text-4xl font-light text-[#1b2b5a] mb-3">
              {title} Department
            </h1>
            <div className="text-sm font-semibold text-[#0b2a5b]/80 flex items-center flex-wrap gap-2 uppercase tracking-wider">
              <Link href="/home" className="hover:text-primary transition-colors">Home</Link> 
              <span className="mx-1 opacity-60">›</span> 
              
              {cleanUnitName && (
                <>
                  <span className="text-gray-700">{cleanUnitName}</span>
                  <span className="mx-1 opacity-60">›</span>
                </>
              )}
              
              <span className="text-gray-700">Departments</span>
              <span className="mx-1 opacity-60">›</span>
              <span className="text-primary">{title}</span>
            </div>
            {/* <div className="text-sm font-medium text-[#1b2b5a]/80 flex items-center flex-wrap gap-2">
              <Link href="/home" className="hover:text-primary transition-colors">Home</Link> 
              <span className="mx-1">›</span> 
              {cleanUnitName && (
                <>
                  <span className="text-gray-700">{cleanUnitName}</span>
                  <span className="mx-1">›</span>
                </>
              )}
              <span className="text-gray-700">Departments</span>
              <span className="mx-1">›</span>
              <span className="text-primary">{title}</span>
            </div> */}
          </div>
        </div>
      </section>

      {/* 🔹 Details Section: HTML Content + Dynamic Image */}
      <section className="bg-[#f7f7f7] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            
            {/* Left Content (Text) */}
            <div className="order-2 lg:order-1 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
              {department.short_desc && (
                <p className="text-lg text-[#0c2c68] font-medium mb-6 pb-6 border-b border-gray-100">
                  {department.short_desc}
                </p>
              )}
              <div
                className="prose prose-lg max-w-none text-gray-700 prose-p:leading-8 prose-headings:text-[#0c2c68]"
                dangerouslySetInnerHTML={{
                  __html: department.details || "<p>Detailed information about this department will be updated soon.</p>",
                }}
              />
            </div>

            {/* Right Image Card */}
            <div className="order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-white">
                <Image
                  src={imageUrl}
                  alt={`${title} Department at Spandan Hospital`}
                  fill
                  unoptimized={true} // Bypasses Azure 403 errors
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}