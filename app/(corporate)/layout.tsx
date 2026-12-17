import AuthProvider from "@/components/AuthProvider";
import CorporateHeader from "@/components/CorporateHeader";
import DashboardMenuLoader from "@/components/DashboardMenuLoader";
import Footer from "@/components/Footer";
import HotKeys from "@/components/Hotkeys";
import HiringPopupModal from "@/components/HiringPopupModal";
import { getPublicJson } from "@/lib/serverFetch";
import { getUnitTypeDataFromJson } from "@/lib/unitTypeDetails";
import { getUniqueStates } from "@/lib/statelist"
import { Metadata } from "next";
async function getFaq() {
  return getPublicJson<any>(`${process.env.API_URL}faq`, { data: [] });
}

async function getWhyChooseUs() {
  return getPublicJson<any>(`${process.env.API_URL}whyChooseUs`, { data: [] });
}


// ✅ SEO (uses SAME API — no duplicate call)
export async function generateMetadata(): Promise<Metadata> {
  // const seo = await getGlobalSeoData();
  const seo = await getUnitTypeDataFromJson();
  const statelist = await getUniqueStates();
  const data = seo?.data?.unit_master;
  const title = data?.page_title || "Spandan Hospital Management";
  const description = data?.page_desc || "Best hospital services";
  const image = data?.image_url || "/images/logo.png";
  console.log(statelist)
  return {
    title,
    description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
    openGraph: {
      title,
      description,
      url: `${process.env.NEXT_PUBLIC_APP_URL}/home`,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },

    alternates: {
      canonical: process.env.NEXT_PUBLIC_APP_URL,
    },
  };
}

async function getService() {
  return getPublicJson<any>(`${process.env.API_URL}service`, { data: [] });
}

// const getUnitType = async () => {
//   return getPublicJson<any>(`${process.env.EXTERNAL_API_URL}unitType`, { data: { unit_type: [] } });
// };

const getCorporateMenu = async () => {
  return getPublicJson<any>(`${process.env.API_URL}dashboardMenu`, { data: [] });
};


export default async function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [
    md_faq,
    md_service,
    unitType_details,
    md_dashmenu_response,
    md_why_choose_us,
    statelist,
  ] = await Promise.all([
    getFaq(),
    getService(),
    getUnitTypeDataFromJson(),
    getCorporateMenu(),
    getWhyChooseUs(),
    getUniqueStates(),
  ]);
  return (
    <>
      <AuthProvider>
        <HotKeys />
        <DashboardMenuLoader
          initialMenu={md_dashmenu_response?.data}
        />
        <CorporateHeader is_corporate={true} statelist={statelist}/>
        <HiringPopupModal />
        {children}
        <Footer
          md_unit_typeDtls={unitType_details ? unitType_details?.data : null}
          md_service={md_service ? (md_service as any)?.data || [] : []}
          md_faq={md_faq?.data || []}
          md_why_choose_us={md_why_choose_us?.data || []}
        />
      </AuthProvider>
    </>
  );
}
