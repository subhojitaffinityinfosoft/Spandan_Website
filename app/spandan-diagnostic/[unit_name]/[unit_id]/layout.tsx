import AuthProvider from "@/components/AuthProvider";
import CorporateHeader from "@/components/CorporateHeader";
import Footer from "@/components/Footer";
import HotKeys from "@/components/Hotkeys";
import UnitWiseMenuLoader from "@/components/UnitWiseMenuLoader";
// getUnitType
import { getUnitDetailsByUnitId  } from "@/lib/api";
import { decryptParam } from "@/lib/routeCrypto";
import { getPublicJson } from "@/lib/serverFetch";
import { getUnitTypeDataFromJson } from "@/lib/unitTypeDetails";
import { Metadata } from "next";

async function getFaq() {
  return getPublicJson<any>(`${process.env.API_URL}faq`, { data: [] });
}

async function getUnitWiseServiceByUnitId(unit_id:number) {
  return getPublicJson<any[]>(`${process.env.API_URL}unitWiseService?unit_id=${unit_id}`, []);
}

async function getWhyChooseUs() {
  return getPublicJson<any>(`${process.env.API_URL}whyChooseUs`, { data: [] });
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
  const { unit_name, unit_id } = await params;
  if (!unit_id) return {};
  // ✅ API call (cached)
  const encrypt_unit_id = decryptParam(unit_id); 
  const data = await getUnitDetailsByUnitId(encrypt_unit_id);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
  // ✅ Correct dynamic URL
  const url = `${baseUrl}/spandan-hospital/${unit_name}/${unit_id}`;
  const title = data?.unit_details?.page_title || "Spandan Hospital";
  const description = data?.unit_details?.page_desc || "Best hospital services";
  const author = data?.unit_details?.unit_name || "Spandan Hospital Authority";

  const image = data?.unit_details?.unit_image_Url
    ? data?.unit_details?.unit_image_Url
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

const getUnitWiseMenu = async (unit_id:number) => {
  return getPublicJson<any>(`${process.env.API_URL}unitWiseMenu?unit_id=${unit_id}`, { data: [] });
};



export default async function LocationDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ unit_name: string; unit_id: string }>
}) { 
  const parameter = await params;
  const encrypt_unit_id = decryptParam(parameter?.unit_id); 
  const md_faq = await getFaq();
  const md_why_choose_us = await getWhyChooseUs();
  const md_service = await getUnitWiseServiceByUnitId(encrypt_unit_id? Number(encrypt_unit_id) : 0);
  const unit_wise_menu = await getUnitWiseMenu(encrypt_unit_id);
  const md_unit_details = await getUnitDetailsByUnitId(encrypt_unit_id);
  const unitType_details =  await getUnitTypeDataFromJson();
  console.log(md_unit_details)
  return (
    <>
      <AuthProvider>
              <HotKeys/>
              <UnitWiseMenuLoader 
               unit_details={md_unit_details?.data}
               initialMenu={unit_wise_menu?.data}
              />
              <CorporateHeader is_corporate={false} />
              {children}
              <Footer 
                md_unit_typeDtls={unitType_details?.data}
                is_corporate_footer={false} 
                md_service={(md_service as any)?.data || []} 
                md_faq={md_faq?.data || []}
                md_why_choose_us={md_why_choose_us?.data || []}
              />
      </AuthProvider>
    </>
  );
}
