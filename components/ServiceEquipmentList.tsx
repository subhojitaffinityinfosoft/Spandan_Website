'use client';
// app/components/ServiceEquipmentList.tsx
import Image from "next/image";
import Link from "next/link";
import { encryptParam } from "@/lib/routeCrypto";
import HealthPackageSwiper, { HealthPackage } from "./HealthPackageSwiper";
import { usePathname } from "next/navigation";
import ServicePriceList from '@/components/ServicePriceList';
const healthPackages: HealthPackage[] = [
  {
    id: 1,
    schemeName: "Basic Health Check",
    bannerImage: "/images/health-package-1.jpg",

    subtitle:
      "Comprehensive health check with lab tests and imaging. Designed for early detection and preventive care.",

    tags: [
      "Preventive Care",
      "Best Seller",
    ],

    tests: [
      "Lab Tests 79",
      "Complete Blood Count",
      "Blood Sugar - Fasting",
      "Lipid Profile",
      "Liver Function Test",
      "Kidney Function Test",
      "Thyroid Profile",
      "Urine Routine Examination",
      "Chest X-Ray",
      "ECG",
    ],

    highlightedTests: [
      "Lab Tests 79",
    ],

    callNumber: "+91 9876543210",

    knowMoreUrl:
      "/health-packages/basic-health-check",
  },

  {
    id: 2,
    schemeName: "Executive Health Check",
    bannerImage: "/images/health-package-2.jpg",

    subtitle:
      "A comprehensive preventive health package covering essential laboratory and diagnostic investigations.",

    tags: [
      "Executive",
      "Comprehensive",
    ],

    tests: [
      "Lab Tests 95",
      "Complete Blood Count",
      "HbA1c",
      "Lipid Profile",
      "Liver Function Test",
      "Kidney Function Test",
      "Thyroid Profile",
      "Vitamin B12",
      "Vitamin D",
      "ECG",
      "Chest X-Ray",
      "Ultrasound Abdomen",
    ],

    highlightedTests: [
      "Lab Tests 95",
    ],

    callNumber: "+91 9876543210",

    knowMoreUrl:
      "/health-packages/executive-health-check",
  },

  {
    id: 3,
    schemeName: "Advanced Health Check",
    bannerImage: "/images/health-package-3.jpg",

    subtitle:
      "Advanced preventive screening combining laboratory investigations with essential imaging and cardiac evaluation.",

    tags: [
      "Advanced",
      "Full Body",
    ],

    tests: [
      "Lab Tests 120",
      "Complete Blood Count",
      "HbA1c",
      "Lipid Profile",
      "Liver Function Test",
      "Kidney Function Test",
      "Thyroid Profile",
      "Vitamin B12",
      "Vitamin D",
      "Iron Profile",
      "ECG",
      "Chest X-Ray",
      "Ultrasound Abdomen",
      "Cardiac Evaluation",
    ],

    highlightedTests: [
      "Lab Tests 120",
    ],

    callNumber: "+91 9876543210",

    knowMoreUrl:
      "/health-packages/advanced-health-check",
  },

  {
    id: 4,
    schemeName: "Senior Citizen Health Check",
    bannerImage: "/images/health-package-4.jpg",

    subtitle:
      "A preventive health package focused on common health risks and screening needs for senior citizens.",

    tags: [
      "Senior Care",
      "Preventive",
    ],

    tests: [
      "Lab Tests 110",
      "Complete Blood Count",
      "Blood Sugar",
      "HbA1c",
      "Lipid Profile",
      "Liver Function Test",
      "Kidney Function Test",
      "Thyroid Profile",
      "Vitamin B12",
      "Vitamin D",
      "ECG",
      "Chest X-Ray",
    ],

    highlightedTests: [
      "Lab Tests 110",
    ],

    callNumber: "+91 9876543210",

    knowMoreUrl:
      "/health-packages/senior-citizen",
  },
];

export default function ServiceEquipmentList({ data, unitId, unitName }: { data: any[], unitId: string, unitName: string }) {
  const pathname = usePathname();
  const firstSegment = pathname.split('/')[1];
  let targetRoute = "spandan-hospital"; // Default

  if (firstSegment.startsWith("spandan_")) { targetRoute = firstSegment; }
  else if (firstSegment === "diagnostic") { targetRoute = "spandan-diagnostic"; }
  else if (firstSegment === "ppp") { targetRoute = "spandan-ppp"; }
  if (!data || data.length === 0) return null;

  return (
    <section className="pt-6 pb-2 bg-mist-50 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-10">
          <p className="uppercase tracking-widest text-sm text-primary font-bold mb-2">Technology</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0c2c68]">
            Advanced Equipment
          </h2>
        </div>

        {/* Alternating List */}
        <div className="space-y-20 lg:space-y-10">
          {data.map((item, index) => {
            const isEven = index % 2 === 0; // True for 0, 2, 4 (Right Image) | False for 1, 3 (Left Image)
            const imageUrl = item.banner_file_path || item.img_name || "/images/logo.png";
            const safeName = item.name?.trim().replace(/\s+/g, "-").toLowerCase();
            const href = `/${targetRoute}/${unitName}/${unitId}/equipment/${safeName}/${encryptParam(item.id)}`;

            return (
              <div key={item.id} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                {/* Text Content */}
                <div className={`order-2 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <h3 className="text-3xl lg:text-4xl font-semibold text-[#0c2c68] mb-6 leading-tight">
                    {item.name}
                  </h3>

                  <div
                    className="prose prose-lg text-gray-600 mb-8 line-clamp-10 prose-p:leading-8"
                    dangerouslySetInnerHTML={{ __html: item.desc || item.title || "" }}
                  />

                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#0b2a5b] text-white rounded-full font-medium hover:bg-primary transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                  >
                    Read More
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>

                {/* Image Content */}
                <div className={`order-1 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl bg-[#def0f2] group">
                    <Image
                      src={imageUrl}
                      alt={item.name}
                      fill
                      unoptimized={true}
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[#0b2a5b]/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
        <ServicePriceList />
        <HealthPackageSwiper
          packages={healthPackages}
          title="Health Packages"
          subtitle="Comprehensive preventive health packages for early detection and better healthcare."
        />

      </div>
    </section>
  );
}