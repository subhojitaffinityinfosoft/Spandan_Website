import NoDataFound from '@/components/AppNoDataFound';
import DepartmentSection from '@/components/DepartmentSection';
// import DepartmentSlider from '@/components/DepartmentSlider';
import ManagementGrid from '@/components/ManagementGrid';
import ManagementAccordion from '@/components/PageContentAccordian';
import DepartmentSliderUnitWise from '@/components/UnitWiseDepartmentSlider';
import { decryptParam } from '@/lib/routeCrypto';
import { notFound } from 'next/navigation';

async function getDepartmentByDepartmentId(dept_id: number) {
  const res = await fetch(
    `${process.env.API_URL}departmentById/${dept_id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch department");
  }

  return res.json();
}

const page  = async ({
  params
}: {
  params: Promise<{ dept_dtls?: string[],unit_id:string,unit_name:string }>
}) =>{
  const resolvedParams = await params;
  const segments = resolvedParams.dept_dtls || [];
  const dcrypted_menu_id = decryptParam(segments[1]);
  const dcrypted_unit_id = decryptParam(resolvedParams?.unit_id);
  if (!dcrypted_menu_id || !dcrypted_unit_id) {
    notFound();
  }
  const dept_dtls = await getDepartmentByDepartmentId(dcrypted_menu_id);
  return (
    <>
    {dept_dtls?.data ? <DepartmentSection department={dept_dtls.data} unitName={resolvedParams?.unit_name}/> : <NoDataFound/>}
     {
      (dept_dtls?.data?.pagecontent && dept_dtls?.data?.pagecontent?.length > 0) ? 
          dept_dtls?.data?.sub_content_show_type == 'D' 
          ?  <ManagementAccordion data={dept_dtls?.data?.pagecontent}/>
          :  <ManagementGrid data={dept_dtls?.data?.pagecontent} imagePosition={dept_dtls?.data?.sub_content_show_pattern}/> : <></>
    
      }
     <DepartmentSliderUnitWise
     unitName={resolvedParams?.unit_name} 
     unitId={resolvedParams?.unit_id} 
     />
  </>
  )
}

export default page
