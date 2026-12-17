
import ServiceSection from '@/components/ServiceSection';
// import DoctorFilters from '@/components/DoctorFilters';
// import DoctorCard from '@/components/DoctorCard';
import DoctorsContainer from '@/components/DoctorsContainer';
import { getPublicJson } from '@/lib/serverFetch';
import { DoctorList } from '@/types/doctor';

async function getDotorList() {
  return getPublicJson<any[]>(`${process.env.EXTERNAL_API_URL_DEDUPLICATE}doctorList`, []);
}

const page = async () => {

  const md_doctor:any = await getDotorList();
  return (
    <>
        <ServiceSection title={'Appoinment'}/>
        <DoctorsContainer doctors={(md_doctor?.data || []).filter((el:DoctorList) => el.department_id)}/>
        {/* <div className="max-w-7xl mx-auto px-6 py-16">
            <DoctorFilters />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {md_doctor.map((doctor:any) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
            </div>

        </div> */}


    </>
  )
}

export default page
