import NoDataFound from '@/components/AppNoDataFound';
import ServiceSection from '@/components/AppServiceSection';
import ManagementGrid from '@/components/ManagementGrid';
import ManagementAccordion from '@/components/PageContentAccordian';
import { decryptParam } from '@/lib/routeCrypto';
import { getPublicJson } from '@/lib/serverFetch';
// import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

async function getServiceByServiceId(service_id: number) {
  // const cookieStore = await cookies();
  // let token = cookieStore.get("access_token")?.value;
  return getPublicJson<any>(
    `${process.env.API_URL}serviceById/${service_id}`,
    {data:null,suc:0,msg:""},
    //  {
    //   method: "POST",
    //   body: JSON.stringify({  id:service_id }),
    //   headers: {
    //     Authorization: token ? `Bearer ${token}` : "",
    //     "Content-Type": "application/json",
    //   },
    // },
  );
}


const page = async ({
  params,
}: {
  params: Promise<{ service_dtls?: string[] }>
}) => {
   const segments = await params;
   const __segments = segments.service_dtls || [];
  const dcrypted_service_id = decryptParam(__segments[1])
  if (!dcrypted_service_id) {
    notFound();
  }

  const service_dtls = await getServiceByServiceId(dcrypted_service_id);
  console.log(service_dtls);
  return (
    <>
    {service_dtls ? <ServiceSection service={service_dtls}/> : <NoDataFound/>}
    {
      (service_dtls?.pagecontent && service_dtls?.pagecontent?.length > 0) ? 
          service_dtls?.sub_content_show_type == 'D' 
          ?  <ManagementAccordion data={service_dtls?.pagecontent}/>
          :  <ManagementGrid data={service_dtls?.pagecontent} imagePosition={service_dtls?.sub_content_show_pattern}/> : <></>
    
      }
  </>
  )
}

export default page
