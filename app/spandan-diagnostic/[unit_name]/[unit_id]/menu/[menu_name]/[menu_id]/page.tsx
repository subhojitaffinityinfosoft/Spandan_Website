// import DynamicMenuScreen from '@/components/DynamicMenuScreen';
// import HtmlRenderer from '@/components/HtmlRenderer';
import DynamicMenuScreen from '@/components/DynamicMenuScreen';
import HtmlRenderer from '@/components/HtmlRenderer';
import ServiceSection from '@/components/ServiceSection';
import { getSubmenu } from '@/lib/api';
import { decryptParam } from '@/lib/routeCrypto';
import { IService } from '@/types/service';
import { AllDepartment } from '@/types/unitDetails';
// import { AllDepartment } from '@/types/unitDetails';
import { Metadata } from 'next';
import Image from 'next/image';
// import Image from 'next/image';
// import React from 'react'


async function getUnitWiseServiceByUnitId(unit_id:number) {
  const res = await fetch(`${process.env.API_URL}unitWiseService?unit_id=${unit_id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const response = res?.json();
  return response;
}

async function getUnitWiseDepartmentByUnitId(unit_id:number) {
  const res = await fetch(`${process.env.API_URL}unitWiseDepartment?unit_id=${unit_id}`, {
    cache: "no-store", 
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const response = res?.json();
  return response;
}

export async function generateMetadata({
  params,
}: {
  params: {
    unit_name: string;
    unit_id: string;
    menu_name: string;
    menu_id: string;
  };
}): Promise<Metadata> {
  const { unit_name, unit_id, menu_name, menu_id } = await params;
  if (!menu_id) return {};
  const dcrypted_menu_id = decryptParam(menu_id);
  const data = await getSubmenu(dcrypted_menu_id);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;

  // ✅ Correct dynamic URL
  const url = `${baseUrl}/spandan-diagnostic/${unit_name}/${unit_id}/${menu_name}/${menu_id}`;

  const title = data?.page_title || "Spandan Hospital";
  const description = data?.page_content || "Best hospital services";
  const author = data?.page_caption || "Spandan Hospital Authority";

  const image = data?.fileUrl
    ? `${baseUrl}${data.fileUrl}`
    : `${baseUrl}/images/logo.png`;

  return {
    title,
    description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),

    // ✅ AUTHOR
    authors: [
      {
        name: author,
      },
    ],

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title,
      description,
      url,
      images: [{ url: image }],
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },

    alternates: {
      canonical: url,
    },
  };
}
export default async function Page({
  params,
}: {
  params: {
    unit_name: string;
    unit_id: string;
    menu_name: string;
    menu_id: string;
  };
}) {
  const segments = await params;
  const dcrypted_unit_id = decryptParam(segments?.unit_id);

  const dcrypted_menu_id = decryptParam(segments?.menu_id);
  const md_service = await getUnitWiseServiceByUnitId(segments?.unit_id ? Number(dcrypted_unit_id) : 0); 
  const md_department = await getUnitWiseDepartmentByUnitId(segments?.unit_id ? Number(dcrypted_unit_id) : 0); 
  console.log("md_department")
  console.log(md_department)
  const md_sub_menu = await getSubmenu(segments?.menu_id ? dcrypted_menu_id : '');
  const formatTitle = (text: string) => text?.trim()?.replace(/[^a-zA-Z0-9]/g, " ")?.replace(/\s+/g, " ")?.replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <div>
        <ServiceSection title={segments?.menu_name ? formatTitle(segments?.menu_name) : ''}/>
            <section className="max-w-6xl mx-auto px-4 my-10">
                <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-12 md:col-span-8">

                        <div className="w-full h-full">

                            {md_sub_menu?.data?.fileUrl && (
                                <div className="relative w-full aspect-[2.6/3] mb-10">
                                <Image
                                    src={md_sub_menu?.data?.fileUrl}
                                    fill
                                    className="rounded-lg object-cover"
                                    alt={segments?.menu_name ? segments?.menu_name : "Spandna Hospitals"}
                                />
                                </div>
                            )}

                            <div>
                                {md_sub_menu?.data?.page_content && (
                                    <HtmlRenderer htmlContent={md_sub_menu?.data?.page_content} />
                                )}
                            </div>

                        </div>
                    </div>
                    <div className="col-span-12 md:col-span-4">
                        <DynamicMenuScreen
                            prefix_location="/location"
                            unitId={`/${segments?.unit_id}`}
                            unit_name={`/${segments?.unit_name}`}
                             md_department={md_department?.data?.filter((el:AllDepartment) => el.unitdetails)?.sort((a:any, b:any) => a.seq - b.seq)}
                            md_service={md_service?.data?.filter((el:IService) => el.unitdetails).sort((a:any, b:any) => a.seq - b.seq)}
                        />
                    </div>
                </div>
            </section>
    </div>
  )
}
