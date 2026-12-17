import AppointmentUI from '@/components/AppointmentUI';
import DoctorHeader from '@/components/DoctorHeader';
import TabsSection from '@/components/TabSection';
import { groupBookingDetails } from '@/lib/globalFunc';
import { decryptParam } from '@/lib/routeCrypto';
import { getPublicJson } from '@/lib/serverFetch';
import { DoctorList } from '@/types/doctor';
import { notFound } from 'next/navigation';
// import React from 'react'

async function getDotorByDoctorId(doctor_id:string) {
 try {
    const res = await getPublicJson<any>(
      `${process.env.EXTERNAL_API_URL_DEDUPLICATE}doctorList`,
      null
    );

    const doctor = res?.data?.find(
      (el: DoctorList) => el.doctor_id === Number(doctor_id)
    );

    const appointment_dtls = groupBookingDetails(doctor);

    return {
      success: res?.suc === 1,
      doctor_id,
      doctor,
      appointment_slot_dtls: appointment_dtls,
    };
  } catch (err) {
    return {
      success: false,
      doctor_id,
      doctor: null,
      appointment_slot_dtls: null,
    };
  }
  
}

const page = async ({
  params,
}: {
  params: Promise<{ id?: string }>
}) => {
  const resolvedParams = await params;
  const doctor_id = resolvedParams.id || '';
  const dcrypt_doctor_id = decryptParam(doctor_id);
  if (!dcrypt_doctor_id) {
    notFound();
  }

  const doctor_dtls:any = await getDotorByDoctorId(dcrypt_doctor_id);
  return (
    <>
   <section className="relative mt-[80px]  bg-background">
       <DoctorHeader doctor={doctor_dtls ? doctor_dtls?.doctor || null : null}/>
    </section>
    <section className='w-full max-w-6xl mx-auto mb-6'>
             <div className='grid grid-cols-12 gap-3'>
                <div className='md:col-span-6 col-span-12'>
                    <TabsSection description={doctor_dtls ? doctor_dtls?.doctor?.about : null}/>
                </div>
                <div className='md:col-span-6 col-span-12'>
                    <AppointmentUI 
                      id={doctor_id ? dcrypt_doctor_id : '0'}
                      doctor={doctor_dtls ? doctor_dtls?.doctor : null}
                      groupedData={doctor_dtls ? doctor_dtls?.appointment_slot_dtls : null}
                    />
                </div>

            </div>
    </section>
    </>
  )
}

export default page
