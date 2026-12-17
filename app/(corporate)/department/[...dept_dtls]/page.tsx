// import DepartmentSection from '@/components/DepartmentSection';
// import DepartmentSlider from '@/components/DepartmentSlider';
// import ManagementGrid from '@/components/ManagementGrid';
// import ManagementAccordion from '@/components/PageContentAccordian';
// import { getUnitDetailsByUnitId } from '@/lib/api';
import { decryptParam } from '@/lib/routeCrypto';
import { notFound } from 'next/navigation';
// import { AllDepartment } from '@/types/unitDetails';


// async function getDepartmentByDepartmentId(dept_id: number) {
//   const res = await fetch(
//     `${process.env.API_URL}departmentById/${dept_id}`,
//     {
//       cache: "no-store",
//     }
//   );

//   if (!res.ok) {
//     throw new Error("Failed to fetch department");
//   }

//   return res.json();
// }

// async function getDepartment() {
//     const res = await fetch(`${process.env.API_URL}department`, {
//       cache: "no-store", 
//     });
//     if (!res.ok) {
//       throw new Error("Failed to fetch data");
//     }
//     const response = res?.json();
//     return response;
// }

const page  = async ({
  params
}: {
  params: Promise<{ dept_dtls?: string[] }>
}) =>{
  const resolvedParams = await params;
  const segments = resolvedParams.dept_dtls || [];
  const dcrypted_menu_id = decryptParam(segments[1]);
  if (!dcrypted_menu_id) {
    notFound();
  }
  // const dept_dtls = await getDepartmentByDepartmentId(dcrypted_menu_id);
  //  const md_department = await getDepartment();
  return (
    <>
    <p>DEPARTMENT WORKING</p>
    {/* <DepartmentSection department={dept_dtls} />
     {
          (dept_dtls?.pagecontent && dept_dtls?.pagecontent?.length > 0) ? 
              dept_dtls?.sub_content_show_type == 'D' 
              ?  <ManagementAccordion data={dept_dtls?.pagecontent}/>
              :  <ManagementGrid data={dept_dtls?.pagecontent} imagePosition={dept_dtls?.sub_content_show_pattern}/> : <></>
        
          }
     
     {md_department?.length > 0 && <DepartmentSlider unitId={segments[2]} data={md_department?.filter((el:AllDepartment) => el.id != dcrypted_menu_id)}/>} */}
      
  </>
  )
}

export default page
