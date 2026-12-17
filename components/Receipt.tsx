// components/Receipt.tsx

import { amountToWords } from "@/lib/globalFunc";
import moment from "moment";

interface ReceiptProps {
  hospital: {
    name: string;
    logo: string;
    address: string;
    phone: string;
    email: string;
  };

  receipt: {
    receiptNo: string;
    book_date_time: string;
    appointment_no: string;
    patientName: string;
    age: string;
    gender: string;
    mobile: string;
    address: string;
    appointment_slot: string;
    department: string;
    doctor: string;
    user: string;
    paymentMode: string;
    amount: number;
    appointment_status: string;
    designation:string;
    consultation_fee:number,
    registration_amount:number,
    id:string,
    order_id:string
  };
}

export default function Receipt({
  hospital,
  receipt,
}: ReceiptProps) {
    const amount_in_word = amountToWords(receipt.amount)
  return (
    <div className="mx-auto w-[800px] bg-white p-6 text-[13px] text-black print:w-full print:p-2">

      {/* Header */}

      <div className="flex justify-between border-b-2 border-black pb-3">

        <div className="flex gap-3">

          <img
            src={hospital.logo}
            className="h-16 w-16 object-contain"
            alt=""
          />

          <div>

            <h1 className="text-3xl font-bold text-sky-700">
              {/* {hospital.name} */}
              Spandan Hospital
            </h1>

            <p className="inline-block border border-sky-700 px-2 py-1 font-semibold text-sky-700">
              ISO 9001:2015 Certified
            </p>

          </div>

        </div>

        <div className="text-right text-xs leading-5">
          <p>{hospital.name}</p>

          <p>{hospital.address}</p>

          <p>{hospital.phone}</p>

          <p>{hospital.email}</p>

        </div>

      </div>

      {/* Title */}

      <h2 className="my-4 text-center text-lg font-bold">
        ONLINE OPD BOOKING RECEIPT
      </h2>

      {/* Information */}

      <div className="grid grid-cols-2 gap-x-10 gap-y-2">

        <div>

          <p>
            <b>Appointment No :</b> {receipt.appointment_no}
          </p>
          <p>
            <b>Appointment Status :</b> {receipt.appointment_status}
          </p>
          <p>
            <b>Name :</b> {receipt.patientName}
          </p>

          <p>
            <b>Age :</b> {receipt.age}
          </p>
           <p>
            <b>Gender :</b> {receipt.gender}
          </p>
          <p>
            <b>Mobile :</b> {receipt.mobile}
          </p>
          <p>
            <b>Payment ID :</b> {receipt.id}
          </p>

          {/* <p>
            <b>Address :</b> {receipt.address}
          </p> */}

        </div>

        <div>

          <p>
            <b>Appointment Date :</b> {receipt.book_date_time}
          </p>

          <p>
            <b>Appointment Time Slot :</b> {receipt.appointment_slot}
          </p>
          <p>
            <b>Unit :</b> {hospital.name}
          </p>

          <p>
            <b>Department :</b> {receipt.department}
          </p>

          <p>
            <b>Doctor :</b> {receipt.doctor}
            <br/>
            {receipt.designation}
          </p>
          <p>
            <b>Order ID :</b> {receipt.order_id}
          </p>

          

        </div>

      </div>

      {/* Table */}

      <table className="mt-6 w-full border-collapse">

        <thead>

          <tr>

            <th className="border border-black p-2 w-16">
              S.No.
            </th>

            <th className="border border-black p-2">
              Particular
            </th>

            <th className="border border-black p-2 w-28">
              Mode
            </th>

            <th className="border border-black p-2 w-32">
              Amount
            </th>

          </tr>

        </thead>

        <tbody>

          <tr>

            <td className="border border-black p-2 text-center">
              1
            </td>

            <td className="border border-black p-2 text-center">
              Consultation Fee
            </td>

            <td className="border border-black p-2 text-center uppercase">
              Online ({receipt.paymentMode})
            </td>

            <td className="border border-black p-2 text-right">
              ₹ {receipt.consultation_fee.toFixed(2)}
            </td>

          </tr>

          {receipt.registration_amount > 0 && (
          <tr>

            <td className="border border-black p-2 text-center">
              2
            </td>

            <td className="border border-black p-2 text-center">
              Registration Fees
            </td>

            <td className="border border-black p-2 text-center uppercase">
              Online ({receipt.paymentMode})
            </td>

            <td className="border border-black p-2 text-right">
              ₹ {receipt.registration_amount.toFixed(2)}
            </td>

          </tr>)}

          <tr>

            <td
              colSpan={3}
              className="border border-black p-2 text-right font-bold"
            >
              Paid Amount ({amount_in_word})
            </td>

            <td className="border border-black p-2 text-right font-bold">
              ₹ {receipt.amount.toFixed(2)}
            </td>

          </tr>

        </tbody>

      </table>

      {/* Amount */}

      <div className="mt-2 border border-black p-2">

        <span>Received with thanks :</span>

        <b className="ml-2">
          ₹ {receipt.amount.toFixed(2)}/-
        </b>
        <span> from {receipt.patientName}</span>


      </div>

      {/* Footer */}

      <div className="mt-16 flex justify-end">

        <div className="text-center">

          <div className="mb-3 border-b border-black w-48"></div>

          <p className="font-semibold">
            Authorized Signature
          </p>

        </div>

      </div>

    <div className="mt-1   border-gray-200 pt-8 flex justify-between items-center">

      <div>

        <p className="text-gray-500 text-sm mt-1">
             This is a system-generated receipt and does not require a signature or stamp.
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

    </div> 

    </div>
  );
}