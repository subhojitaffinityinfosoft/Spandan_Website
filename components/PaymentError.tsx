"use client";

import { motion } from "framer-motion";
import { IconX, IconHome } from "@tabler/icons-react";
import Image from "next/image";
import { PaymentCaptureRoot } from "@/types/paymentCapture";
import moment from "moment";
import Link from "next/link";
type Props = {
    data: PaymentCaptureRoot
}
export default function PaymentFailed({ data }: Props) {
const { payment_data, doctor_data, appointment_data } = data;
// console.log(doctor_data)
  return (
    <section className={`min-h-screen flex items-center justify-center bg-gradient-to-br
    ${data?.appointment_data?.is_payment == 'N' ? 'from-tertiary-900  to-indigo-900' : 'from-red-900 via-rose-900 to-indigo-900'}
     p-6`}>

      <div className="max-w-3xl w-full text-center">

        {/* Animated Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className={`mx-auto w-20 h-20 rounded-full ${(data?.appointment_data?.is_payment == 'N') ? 'bg-tertiary-500' : 'bg-red-500'}  flex items-center justify-center shadow-lg`}
        >

          <motion.div
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <IconX size={36} color="background" />
          </motion.div>

        </motion.div>

        {/* Title */}
        <h1 className="text-3xl font-semibold text-background mt-6">
          {data?.appointment_data?.is_payment == 'C' ? "Booking Cancel" : data?.appointment_data?.is_payment == 'N' ? 'Booking Pending' : "Payment Failed"}
        </h1>

        <p className="text-red-200 mt-2">
          Your transaction could not be completed.
        </p>
           {/* GLASS CARDS */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
        {/* ERROR CARD */}
          <div className=" backdrop-blur-xl bg-background/10 border border-background/20 rounded-2xl p-6 text-background shadow-xl text-left h-full">

            <h3 className="font-semibold text-lg mb-4">
              Transaction Details
            </h3>

            <Row label="Status">
              <span className={`${data?.appointment_data?.is_payment == 'N' ? 'bg-tertiary-500/20  text-tertiary-300' : 'bg-red-500/20  text-red-300'}  px-2 py-1 rounded text-xs`}>
               {data?.appointment_data?.is_payment == 'N' ? 'PENDING' :  data?.appointment_data?.is_payment == 'C' ? 'CANCELED' :'FAILED'}
              </span>
            </Row>

           { data?.appointment_data?.is_payment == 'F' && <Row label="Reason">
              Payment was declined
              </Row>
            }

            {appointment_data?.is_payment == 'F' && <Row label="Error Code">
              N/A
            </Row>}

            {appointment_data?.is_payment == 'F' && <Row label="Payment Method">
             Unknown
            </Row>}

            {/* <Row label="Suggestion">Please check your payment method or try again.</Row> */}

          </div>


          <div className="backdrop-blur-xl bg-background/10 border border-background/20 rounded-2xl p-6 text-background shadow-xl  h-full">
        
                    <h3 className="font-semibold text-lg mb-4 text-left">
                      Appointment Details
                    </h3>
        
                    <div className="flex items-center gap-3 mb-4">
        
                      <Image
                        src={doctor_data.doctor_image || '/images/dummy-doctor.jpg'}
                        width={48}
                        height={48}
                        alt="doctor"
                        placeholder="blur"
                        blurDataURL="/images/placeholder.png"
                        className="rounded-full"
                      />
        
                      {/* <div>
                        <p className="font-medium text-left">{doctor_data.doctor_name}</p>
                        <p className="text-sm text-purple-200 text-left">
                          {doctor_data.about}
                        </p>
                      </div> */}
        
                    </div>
        
                    <Row label="Patient">{appointment_data.name}</Row>
                    <Row label="Mobile">{appointment_data.mobile}</Row>
        
                    <Row label="Appointment Date">
                      {moment(appointment_data.book_date_time).format("DD MMM YYYY")}
                    </Row>
                    <Row label="Appointment Slot">
                      {appointment_data.appointment_slot ? appointment_data.appointment_slot : '--'}
                    </Row>
        
                    <Row label="Consultation Fee">
                      ₹{doctor_data.online_fees}
                    </Row>
        
                    <Row label="Unit">
                      {doctor_data.unit_name}
                    </Row>
        
          </div>
          </div>
        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">

          {/* Retry */}
          {/* <button className="flex items-center gap-2 bg-background text-red-700 px-5 py-2 rounded-lg font-medium shadow hover:scale-105 transition">

            <IconRefresh size={18} />
            Retry Payment

          </button> */}

          {/* Home */}
          <Link href={'/main/dashboard'} className={`flex items-center gap-2 bg-destructive text-background px-5 py-2 rounded-lg font-medium shadow 
          ${appointment_data?.is_payment == 'N' ? 'hover:bg-tertiary-700 ' : "hover:bg-red-700 "}
            
          transition`}>

            <IconHome size={18} />
            Go Home

          </Link>

        </div>

      </div>

    </section>
  );
}

function Row({ label, children }: any) {
  return (
    <div className="flex justify-between text-sm py-1">
      <span className="text-red-200">{label}</span>
      <span className="font-medium text-xs">{children}</span>
    </div>
  );
}