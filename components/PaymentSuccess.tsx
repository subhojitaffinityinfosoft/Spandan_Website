"use client";

import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

import { motion } from "framer-motion";
import Image from "next/image";
import moment from "moment";

import {
  IconPrinter,
  IconCircleCheckFilled,
} from "@tabler/icons-react";

import { PaymentCaptureRoot } from "@/types/paymentCapture";
import HtmlRenderer from "./HtmlRenderer";
import Receipt from "./Receipt";

type Props = {
  data: PaymentCaptureRoot;
};

export default function PaymentSuccess({
  data,
}: Props) {
  console.log(data)
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Receipt-${data.payment_data.id}`,
  });

  const {
    payment_data,
    doctor_data,
    appointment_data,
  } = data;
  const amount = payment_data.amount / 100;
console.log(data)
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/90 via-primary to-primary/80 p-6">

      <div className="max-w-5xl w-full">

        {/* ================================================= */}
        {/* SCREEN UI */}
        {/* ================================================= */}

        <div>

          {/* SUCCESS HEADER */}
          <div className="text-center mb-10">

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.6,
                type: "spring",
              }}
              className="mx-auto w-20 h-20 rounded-full bg-green-500 flex items-center justify-center shadow-lg"
            >

              <motion.svg
                viewBox="0 0 52 52"
                className="w-10 h-10"
                initial="hidden"
                animate="visible"
              >

                <motion.path
                  fill="none"
                  stroke="background"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 27l7 7 16-16"
                  variants={{
                    hidden: {
                      pathLength: 0,
                    },
                    visible: {
                      pathLength: 1,
                      transition: {
                        duration: 0.6,
                      },
                    },
                  }}
                />

              </motion.svg>

            </motion.div>

            <h1 className="text-3xl font-semibold text-background mt-6">
              Payment Successful
            </h1>

            <p className="text-purple-200 mt-2">
              Your appointment has been confirmed successfully
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="backdrop-blur-xl bg-background/10 border border-background/20 rounded-3xl p-6 text-background shadow-2xl">

              <h3 className="font-semibold text-xl mb-5">
                Payment Details
              </h3>

              <Row
                label="Payment Status"
                value={payment_data.status?.toLocaleLowerCase()?.includes('capture') ? "SUCCESS" : payment_data.status.toUpperCase()}
              />

               <Row
                label="Appointment Status"
                value={appointment_data.is_payment == 'C' ? 'CANCEL' : "SUCCESS"}
              />

              <Row
                label="Consultation Fee"
                value={`₹${doctor_data.online_fees || 0}`}
              />

              {/* Only show registration fee if it exists and is greater than 0 */}
              {appointment_data.registration_amount > 0 && (
                <Row
                  label="Registration Amount"
                  value={`₹${appointment_data.registration_amount}`}
                />
              )}

              {/* <Row
                label="Total Amount"
                value={`₹${amount}`}
              /> */}

              <Row
                label="Method"
                value={payment_data.method.toUpperCase()}
              />

              <Row
                label="Payment ID"
                value={payment_data.id}
              />

              <Row
                label="Order ID"
                value={payment_data.order_id}
              />

            </div>

            {/* APPOINTMENT DETAILS */}
            <div className="backdrop-blur-xl bg-background/10 border border-background/20 rounded-3xl p-6 text-background shadow-2xl">

              <h3 className="font-semibold text-xl mb-5">
                Appointment Details
              </h3>

              <div className="flex items-center gap-4 mb-6">

                <Image
                  src={
                    doctor_data.doctor_image ||
                    "/images/dummy-doctor.jpg"
                  }
                  width={40}
                  height={40}
                  alt="doctor"
                  className="rounded-sm border-2 border-background/30"
                />

                <div>

                  <p className="font-semibold text-lg">
                    {doctor_data.doctor_name}
                  </p>

                  <p className="text-sm text-purple-200">
                    {doctor_data.degree}
                  </p>
                    {/*{doctor_data.about && <HtmlRenderer
                      htmlContent={doctor_data.about}
                    />}*/}
                </div>

              </div>

              <Row
                label="Patient"
                value={appointment_data.name}
              />

              <Row
                label="Mobile"
                value={appointment_data.mobile}
              />
              <Row
                  label="Appointment No"
                  value={appointment_data?.appointment_no || 'N/A'}
              />

              <Row
                label="Appointment Date"
                value={moment(
                  appointment_data.book_date_time
                ).format("DD MMM YYYY")}
              />

              <Row
                label="Slot"
                value={
                  appointment_data.appointment_slot ||
                  "--"
                }
              />

              <Row
                label="Unit"
                value={doctor_data?.unit_name}
              />

            </div>

          </div>

          {/* PRINT BUTTON */}
          <div className="flex justify-center mt-10">

            <button
              onClick={handlePrint}
              className="flex cursor-pointer items-center gap-2 bg-background text-primary px-6 py-3 rounded-full font-medium hover:scale-105 transition-all"
            >

              <IconPrinter size={20} />
              Print Receipt

            </button>

          </div>

        </div>

        {/* ================================================= */}
        {/* PRINT SECTION ONLY */}
        {/* ================================================= */}

        {/* ================================================= */}
{/* PRINT SECTION ONLY */}
{/* ================================================= */}

<div className="hidden">

  <div
    ref={printRef}
    className="bg-background text-foreground min-h-screen p-10"
  >

    {/* <div className="flex justify-between items-start border-b-2 border-gray-200 pb-8">

      <div className="flex items-center gap-4">

        <div className="w-16 h-16 rounded-3xl flex items-center justify-center">
          <Image
            alt="Spandan Logo"
            src={'/logo.png'}
            height={36}
            width={36}
          />

        </div>

        <div>

          <h1 className="text-4xl font-black tracking-tight">
            Payment Receipt
          </h1>

          <p className="text-gray-500 mt-1">
            Appointment Confirmation Receipt
          </p>

        </div>

      </div>

      <div className="text-right">

        <p className="text-sm text-gray-500">
          Receipt ID
        </p>

        <p className="font-bold text-lg">
          #{payment_data.id}
        </p>

        <p className="text-sm text-gray-500 mt-4">
          Payment Date
        </p>

        <p className="font-medium">
          {moment
            .unix(payment_data.created_at)
            .format(
              "DD MMM YYYY, hh:mm A"
            )}
        </p>

      </div>

    </div>

    <div className="grid grid-cols-1 gap-1 mt-2">

      <div className="border border-gray-200 rounded-[28px] overflow-hidden">

        <div className="px-6 py-3 border-b bg-gray-50">

          <h2 className="font-bold text-xl">
            Doctor Information
          </h2>

        </div>

        <div className="px-6 py-3">
          <div className="flex items-center gap-4 py-2 border-b border-gray-100">
            <div>

              <h3 className="text-2xl font-bold">
                {doctor_data.doctor_name}
              </h3>
            </div>
          </div>
          <div className="space-y-4 mt-0 ">
            <PaymentRow
              label="Hospital / Unit"
              value={doctor_data.unit_name}
            />
          
            <PaymentRow
              label="Consultation Fee"
              value={`₹${doctor_data.online_fees}`}
            />

          </div>

        </div>

      </div>

      <div className="border border-gray-200 rounded-[28px] overflow-hidden">
        <div className="px-6 py-2 border-b border-b-border bg-gray-50">
          <h2 className="font-bold text-xl">
            Patient Information
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <PaymentRow
              label="Patient Name"
              value={appointment_data.name}
            />
            <PaymentRow
              label="Mobile Number"
              value={appointment_data.mobile}
            />
            <PaymentRow
              label="Email Address"
              value={payment_data.email}
            />
            <PaymentRow
              label="Appointment No"
              value={
                appointment_data
                  ?.appointment_no || "N/A"
              }
            />
            <PaymentRow
              label="Appointment Date"
              value={moment(
                appointment_data.book_date_time
              ).format("DD MMM YYYY")}
            />
            <PaymentRow
              label="Appointment Slot"
              value={
                appointment_data.appointment_slot ||
                "--"
              }
            />
          </div>

        </div>

      </div>

    </div>

    <div className="mt-1 border border-gray-200 rounded-[28px] overflow-hidden">

      <div className="px-6 py-2 border-b bg-gray-50">

        <h2 className="font-bold text-xl">
          Payment Information
        </h2>

      </div>

      <div className="p-6">

        <div className="space-y-4">

          <PaymentRow
            label="Payment Status"
            value={payment_data.status.toUpperCase()}
          />

          <PaymentRow
            label="Payment Method"
            value={payment_data.method.toUpperCase()}
          />

          <PaymentRow
            label="Order ID"
            value={payment_data.order_id}
          />

          <PaymentRow
            label="Payment ID"
            value={payment_data.id}
          />

          <PaymentRow
            label="UPI ID"
            value={payment_data.vpa || "--"}
          />

        </div>

      </div>

    </div>

    <div className="mt-1   border-gray-200 pt-8 flex justify-between items-center">

      <div>

        <p className="font-semibold text-lg">
          Thank you for your payment
        </p>

        <p className="text-gray-500 text-sm mt-1">
          This is a computer-generated
          receipt.
        </p>

      </div>

      <div className="text-right">

        <p className="text-sm text-gray-500">
          Generated On
        </p>

        <p className="font-medium">
          {moment().format(
            "DD MMM YYYY, hh:mm A"
          )}
        </p>

      </div>

    </div> */}

     <Receipt
            hospital={{
                name: data?.doctor_data?.unit_name,
                logo: "/logo.png",
                address:data?.doctor_data?.unit_address,
                phone: data?.doctor_data?.unit_mobile,
                email: data?.doctor_data?.unit_email,
            }}
            receipt={{
                receiptNo: payment_data?.order_id,
                book_date_time: moment(appointment_data?.book_date_time).format('DD/MM/YYYY'),
                appointment_slot: appointment_data?.appointment_slot,
                patientName: appointment_data?.name,
                age: `${appointment_data?.age > 0 ? appointment_data?.age + 'Y' : ''} ${(appointment_data?.month > 0) ? appointment_data?.month + 'M' : ''} ${(appointment_data?.day > 0) ? appointment_data?.day + 'D' : ''}`,
                gender: appointment_data?.gender_id,
                mobile: appointment_data?.mobile?.toString(),
                address: "NOIDA",
                department:doctor_data?.department_name,
                doctor: doctor_data?.doctor_name,
                user: "Soft",
                paymentMode: payment_data?.method,
                amount:amount,
                appointment_no:appointment_data?.appointment_no,
                appointment_status:appointment_data.is_payment == 'C' ? 'CANCEL' : "SUCCESS",
                designation:doctor_data.degree,
                consultation_fee: doctor_data.online_fees || 0,
                registration_amount: (appointment_data as any).registration_amount || 0,
                id: payment_data?.id,
                order_id: payment_data?.order_id || "",
            }}
        />

  </div>

</div>

      </div>

    </section>
  );
}

/* ================================================= */
/* SCREEN ROW */
/* ================================================= */

function Row({
  label,
  value,
}: {
  label: string;
  value: any;
}) {
  return (
    <div className="flex justify-between py-2 border-b border-background/10">

      <span className="text-purple-200">
        {label}
      </span>

      <span className="font-medium">
        {value}
      </span>

    </div>
  );
}

/* ================================================= */
/* PRINT ROW */
/* ================================================= */

function PrintRow({
  label,
  value,
}: {
  label: string;
  value: any;
}) {
  return (
    <div className="mb-5">

      <p className="text-sm text-gray-400 mb-1">
        {label}
      </p>

      <p className="font-semibold">
        {value}
      </p>

    </div>
  );
}

/* ================================================= */
/* PAYMENT ROW */
/* ================================================= */

function PaymentRow({
  label,
  value,
}: {
  label: string;
  value: any;
}) {
  return (
    <div className="flex justify-between pb-0">

      <span className="text-gray-500">
        {label}
      </span>

      <span className="font-semibold">
        {value}
      </span>

    </div>
  );
}