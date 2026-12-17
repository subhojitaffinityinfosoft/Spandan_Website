import { AppointmentDetails } from "@/types/appointmentList";
import { DoctorList } from "@/types/doctor";
import moment from "moment";

interface RefundResult {
  refundPercentage: number;
  refundAmount: number;
  remainingHours: number;
}

export const groupBookingDetails = (doctor: DoctorList) => {
  const groupedData = doctor.booking_details_list.map((item) => {
    const [day, month, year] = item.booking_date.split("/");

    const dateObj = new Date(`${year}-${month}-${day}`);

    const monthYear = dateObj.toLocaleString("en-US", {
      month: "short",
      year: "numeric",
    });

    return {
      monthYear,
      booking_date: item.booking_date,
      slot: `${item.visit_from} - ${item.visit_to}`,
      visit_day: item.visit_day,
      available_slot: item.available_slot,
      schedule_id: item.schedule_id,
      doctor_id: doctor.doctor_id,
      doctor_name: doctor.doctor_name,
      online_fees: doctor.online_fees,
      department_name: doctor.department_name,
      unit_name: doctor.unit_name,
    };
  });

  return groupedData.reduce((acc: any, curr: any) => {
    // Month Group
    if (!acc[curr.monthYear]) {
      acc[curr.monthYear] = {};
    }

    // Date Group
    if (!acc[curr.monthYear][curr.booking_date]) {
      acc[curr.monthYear][curr.booking_date] = [];
    }

    // Push Slot Data
    acc[curr.monthYear][curr.booking_date].push({
      slot: curr.slot,
      visit_day: curr.visit_day,
      available_slot: curr.available_slot,
      schedule_id: curr.schedule_id,
      doctor_id: curr.doctor_id,
      doctor_name: curr.doctor_name,
      online_fees: curr.online_fees,
      department_name: curr.department_name,
      unit_name: curr.unit_name,
    });

    return acc;
  }, {});
};

const ones = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];

const tens = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];

function convertBelowThousand(num: number): string {
  let result = "";

  if (num >= 100) {
    result += `${ones[Math.floor(num / 100)]} Hundred `;
    num %= 100;
  }

  if (num >= 20) {
    result += `${tens[Math.floor(num / 10)]} `;
    num %= 10;
  }

  if (num > 0) {
    result += `${ones[num]} `;
  }

  return result.trim();
}

export function amountToWords(amount: number): string {
  if (amount === 0) {
    return "Rupees Zero Only";
  }

  const rupees = Math.floor(amount);
  const paise = Math.round((amount - rupees) * 100);

  let num = rupees;
  let words = "";

  const crore = Math.floor(num / 10000000);
  num %= 10000000;

  const lakh = Math.floor(num / 100000);
  num %= 100000;

  const thousand = Math.floor(num / 1000);
  num %= 1000;

  const hundred = num;

  if (crore) {
    words += `${convertBelowThousand(crore)} Crore `;
  }

  if (lakh) {
    words += `${convertBelowThousand(lakh)} Lakh `;
  }

  if (thousand) {
    words += `${convertBelowThousand(thousand)} Thousand `;
  }

  if (hundred) {
    words += convertBelowThousand(hundred);
  }

  words = words.trim();

  if (paise > 0) {
    return `Rupees ${words} and ${convertBelowThousand(
      paise
    )} Paise Only`;
  }

  return `Rupees ${words} Only`;
}


export function calculateRefundAmount(
  pay_load:AppointmentDetails
): RefundResult {
  const endTime = pay_load.appointment_slot.split("-")[1]?.trim();
  const appointmentEndDateTime = moment(`${moment(pay_load.book_date_time).format("YYYY-MM-DD")} ${endTime}`,"YYYY-MM-DD hh:mm A");
  const now = moment();
  const remainingHours = appointmentEndDateTime.diff(now, "hours", true);
  let refundPercentage = 0;
  if (remainingHours >= 12) {
    refundPercentage = 100;
  } else if (remainingHours >= 6) {
    refundPercentage = 50;
  }
  const refundAmount = Number(((pay_load.amount * refundPercentage) / 100).toFixed(2));
  return {
    remainingHours: Number(remainingHours.toFixed(2)),
    refundPercentage,
    refundAmount,
  };
}