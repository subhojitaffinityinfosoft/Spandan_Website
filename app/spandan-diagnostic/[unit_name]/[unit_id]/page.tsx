import AboutSection from '@/components/AboutSection';
// import DepartmentSlider from '@/components/DepartmentSlider';
import DoctorSlider from '@/components/DoctorSlider';
import InsurancePartners from '@/components/InsurancePartners';
import SearchWithMenus from '@/components/SearchWithMenus';
import TestimonialSlider from '@/components/TestinomialSlider';
// import NoDataFound from '@/components/AppNoDataFound';
import ServiceSlider from '@/components/ServiceSlider';
// import { getUnitDetailsByUnitId } from '@/lib/api';
import { decryptParam } from '@/lib/routeCrypto';
import { getPublicJson } from '@/lib/serverFetch';
import Image from 'next/image';
// import "swiper/css";
// import "swiper/css/navigation";
import DepartmentSliderUnitWise from '@/components/UnitWiseDepartmentSlider';
import BannerTitle from '@/components/BannerTitle';
import EquipmentSlider from '@/components/EquipmentSlider';

async function getUnitWiseDoctorByUnitId(unit_id:number) {
    return getPublicJson<any>(`${process.env.API_URL}unitWiseDoctor`, { data: [] }, {
      method:"POST",
      body:JSON.stringify({
        unit_id:unit_id
      })
    });
}

async function getInsurancePartner() {
    return getPublicJson<any[]>(`${process.env.API_URL}insurance`, [], {
      method:"GET"
    });
}

async function getUnitWisePatientByUnitId(unit_id:number) {
    return getPublicJson<any>(`${process.env.API_URL}unitWisePatient`, { data: [] }, {
      method:"POST",
      body:JSON.stringify({unit_id:unit_id})
    });
}

async function getUnitWiseEquipmentByUnitId(unit_id:number) {
    return getPublicJson<any>(`${process.env.API_URL}unitWiseEquipment`, { data: [] }, {
      method:"POST",
      body:JSON.stringify({ unit_id:unit_id })
    });
}

async function getUnitWiseServiceByUnitId(unit_id:number) {
  return getPublicJson<any[]>(`${process.env.API_URL}unitWiseService?unit_id=${unit_id}`, []);
}

const page = async ({
  params,
}: {
  params:  Promise<{ unit_name: string; unit_id: string }>
}) => {
  const resolvedParams = await params;
  const segments = decryptParam(resolvedParams.unit_id) || ''; 
  const md_unit_wise_doctor = await getUnitWiseDoctorByUnitId(Number(segments));
  const md_patient = await getUnitWisePatientByUnitId(Number(segments));
  const md_insurance = await getInsurancePartner();
  const md_equipment = await getUnitWiseEquipmentByUnitId(Number(segments));
  const md_service = await getUnitWiseServiceByUnitId(Number(segments));
  console.log('dfgdg',md_service)
  // const departments = md_unit_details?.data?.all_department || [];
  return (
    <>
   <section className="relative mt-[80px] w-full min-h-[calc(100vh_-_80px)] ">
            <Image
                src="/images/slider-2-1.jpg" 
                alt="hospital" 
                fill
                className="absolute inset-0 object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(#00507891,#00507891)]" />
              <BannerTitle/>
              <SearchWithMenus/>
    </section>
    {/* {md_unit_details?.data?.unit_details ? <AboutSection data={md_unit_details?.data}/> : <NoDataFound/>} */}
    <AboutSection/>
    {/* {departments.length > 0 && <DepartmentSlider unitId={resolvedParams.unit_id} unitName={resolvedParams?.unit_name} data={departments}/>} */}
    <DepartmentSliderUnitWise
     unitId={resolvedParams.unit_id} unitName={resolvedParams?.unit_name}
    />
    <ServiceSlider 
        data={(md_service as any)?.data || []} 
        unitId={resolvedParams.unit_id} 
        unitName={resolvedParams?.unit_name} 
      />
    <EquipmentSlider 
  data={md_equipment?.data || []} 
  unitId={resolvedParams.unit_id} 
  unitName={resolvedParams?.unit_name} 
/>
    {/* {md_unit_details?.all_department?.filter((el:AllDepartment) => el.unitdetails)?.length > 0 && <DepartmentSlider unitId={resolvedParams.unit_id} unitName={resolvedParams?.unit_name} data={md_unit_details?.all_department?.filter((el:AllDepartment) => el.unitdetails)}/>} */}
    <DoctorSlider data={md_unit_wise_doctor?.data || []}/>
     <section className="px-4 text-center pb-12">
        <h3 className="text-4xl font-medium text-gray-800">
            Our Insurance Partners
        </h3>

        <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
            We are empanelled with leading health insurance providers to offer
            hassle-free cashless and reimbursement facilities for our patients.
        </p>

        <InsurancePartners data={md_insurance || []}/>
    </section>
    <TestimonialSlider data={md_patient?.data || []}/>

    </>
  )
}

export default page
