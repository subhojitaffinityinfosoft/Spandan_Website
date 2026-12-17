import PatientsTable from '@/components/patientTable';
import StatusCard from '@/components/StatusCard'
import { AppointmentDetails } from '@/types/appointmentList';
// import { Patient } from '@/types/patient';
import { IconCalendarEvent, IconCancel, IconStethoscope } from '@tabler/icons-react'
import moment from 'moment';
import { cookies } from "next/headers";

async function getUserWiseAppointment() {

  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();
  const token = cookieStore.get("access_token")?.value;
  const res = await fetch(`${process.env.EXTERNAL_API_URL_DEDUPLICATE}userWiseAppointment`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  // console.log(res)
  if (!res.ok) {
    console.log(res)
    // throw new Error("Failed to fetch data");
    return []
  }

  return res.json();
}


const page = async () => {

  const md_appointment_list = await getUserWiseAppointment();
  console.log("md_appointment_list")
  console.log(md_appointment_list)
  return (
    <section className='p-6 '>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        <StatusCard
            title="Total OPD Booking"
            value={md_appointment_list?.data?.filter((el:AppointmentDetails) => el.is_payment == 'P')?.length}
            change="+12% this month"
            icon={<IconCalendarEvent size={22} />}
        />

        <StatusCard
            title="Total OPD Booking Cancel"
            value={md_appointment_list?.data?.filter((el:AppointmentDetails) => el.is_payment == 'C')?.length}
            change="+8% this week"
            icon={<IconCancel size={22} />}
        />

        <StatusCard
            title="Total Test Booing"
            value="0"
            change="3 on leave"
            icon={<IconStethoscope size={22} />}
        />

        <StatusCard
            title="Total Test Booing cancel"
            value="0"
            change="+14% this month"
            icon={<IconCancel size={22} />}
        />

        </div>

        <div className="">
        <PatientsTable data={md_appointment_list?.data?.sort((a:AppointmentDetails, b:AppointmentDetails) =>
            moment(b.created_at).valueOf() - moment(a.created_at).valueOf()
          )} />
        </div>
    </section>
  )
}

export default page