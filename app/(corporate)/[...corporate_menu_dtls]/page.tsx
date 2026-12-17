import DynamicMenuScreen from "@/components/DynamicMenuScreen";
import HtmlRenderer from "@/components/HtmlRenderer";
import ManagementGrid from "@/components/ManagementGrid";
import ManagementAccordion from "@/components/PageContentAccordian";
import ServiceSection from "@/components/ServiceSection";
import { getSubmenu } from "@/lib/api";
import { decryptParam } from "@/lib/routeCrypto";
import { getPublicJson } from "@/lib/serverFetch";
import { IService } from "@/types/service";
import { AllDepartment } from "@/types/unitDetails";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
// import React from "react";
async function getService() {
    return getPublicJson<any[]>(`${process.env.API_URL}service`, []);
}

async function getDepartment() {
    return getPublicJson<any[]>(`${process.env.API_URL}department`, []);
}


export async function generateMetadata({ params }: any): Promise<Metadata> {
  const segments = await params;
  const subMenuId = segments.corporate_menu_dtls[1] || '';
  if (!subMenuId) {
    return {};
  } 
  const encrypted_sub_menu_id = decryptParam(subMenuId)
 
  const data = await getSubmenu(encrypted_sub_menu_id);

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
  const path = `/${segments?.corporate_menu_dtls?.join("/")}`;
  const url = `${baseUrl}${path}`;
  const title = data?.data?.page_title || "Spandan Hospital";
  const description = data?.data?.page_content || "Best hospital services";
  const author = data?.data?.page_caption || "Spandan Hospital Authority";
  const image = data?.data?.fileUrl ? `${baseUrl}${data.fileUrl}` : `${baseUrl}/images/logo.png`;

  return {
    title,
    description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image }],
    },

    authors: [
      {
        name: author,
      },
    ],

    robots: {
      index: true,
      follow: true,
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

const page = async ({
  params,
}: {
  params: Promise<{ corporate_menu_dtls?: string[] }>
}) => {

  const formatTitle = (text: string) =>
  text
    ?.trim()
    ?.replace(/[^a-zA-Z0-9]/g, " ")
    ?.replace(/\s+/g, " ")
    ?.replace(/\b\w/g, (c) => c.toUpperCase());
    const resolvedParams = await params;
    const segments = resolvedParams.corporate_menu_dtls || [];
    const dcrypted_menu_id = decryptParam(segments[1]) 
    if(!dcrypted_menu_id){
        notFound()
    }
    const md_service:any = await getService();
    const md_department:any = await getDepartment();
    const md_sub_menu:any = await getSubmenu(dcrypted_menu_id);
    console.log(md_sub_menu?.data?.fileUrl)
    return <>
            <ServiceSection title={segments?.length > 0 ? formatTitle(segments[0]) : ''}/>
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
                                    alt={segments?.length > 0 ? segments[0] : "Spandna Hospitals"}
                                />
                                </div>
                            )}

                            <div>
                                {md_sub_menu?.data?.page_content && (
                                    <HtmlRenderer htmlContent={md_sub_menu?.data?.page_content} />
                                )}
                            </div>

                            {
                            (md_sub_menu?.data?.pagecontent && md_sub_menu?.data?.pagecontent?.length > 0) ? 
                                md_sub_menu?.data?.sub_content_show_type == 'A' 
                                ?  <ManagementAccordion data={md_sub_menu?.data?.pagecontent}/>
                                :  <ManagementGrid data={md_sub_menu?.data?.pagecontent} imagePosition={md_sub_menu?.data?.sub_content_show_pattern}/> : <></>
                          
                            }

                        </div>
                    </div>
                    <div className="col-span-12 md:col-span-4">
                        <DynamicMenuScreen
                            prefix_location="/location"
                             md_department={md_department ? md_department?.data.filter((el:AllDepartment) => el.unitdetails)?.sort((a:any, b:any) => a.seq - b.seq) : []}
                            md_service={md_service ? md_service?.data?.filter((el:IService) => el.unitdetails)?.sort((a:any, b:any) => a.seq - b.seq) : []}
                        />
                    </div>
                </div>
            </section>
    </>
}
export default page
