"use client";

import { useMemo, useRef, useState } from "react";
import moment from "moment";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";

import AppointmentModal from "./AppointmentModal";
import { DoctorList } from "@/types/doctor";

type GroupedBookingData = {
  [month: string]: {
    [date: string]: {
      slot: string;
      visit_day: string;
      available_slot: number;
      schedule_id: number;
      doctor_id: number;
      doctor_name: string;
      online_fees: number;
      department_name: string;
      unit_name: string;
    }[];
  };
};

type Props = {
  id: string;
  doctor: DoctorList | undefined;
  groupedData: GroupedBookingData;
};

export default function AppointmentUI({
  id,
  doctor,
  groupedData,
}: Props) {

  // 🔥 ALL MONTHS
  const months = useMemo(
    () => Object.keys(groupedData),
    [groupedData]
  );

  // 🔥 FLATTEN ALL DATES
  const allDates = useMemo(() => {
    return months.flatMap((month) =>
      Object.keys(groupedData[month]).map((date) => ({
        month,
        date,
      }))
    );
  }, [months, groupedData]);

  const [selectedMonth, setSelectedMonth] =
    useState(allDates[0]?.month || "");

  const [selectedDate, setSelectedDate] =
    useState<string | null>(
      allDates[0]?.date || null
    );

  const [selectedTime, setSelectedTime] =
    useState<any>("");

  const [schedule_id, setScheduleId] =
    useState<number>(0);

  const [isSubmitted, setIsSubmitted] =
    useState(false);

  const [open, setOpen] = useState(false);

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // 🔥 CURRENT SLOTS
  const timeSlots =
    selectedDate &&
    groupedData[selectedMonth]?.[selectedDate]
      ? groupedData[selectedMonth][selectedDate]
      : [];

  // 🔥 BOOKING
  const handleBooking = () => {
    setIsSubmitted(true);

    if (!selectedDate || !selectedTime) return;

    setOpen(true);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-100 rounded-xl">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-semibold text-gray-800">
          Schedule Appointment
        </h2>

        <button
          onClick={handleBooking}
          className="bg-primary text-background px-5 py-2 rounded-full text-sm"
        >
          Book Appointment
        </button>

      </div>

      {/* 🔥 COMBINED DATE + MONTH SWIPER */}
      <div className="relative mt-4">

        {/* LEFT BUTTON */}
        <button
          ref={prevRef}
          className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white shadow border"
        >
          <IconChevronLeft size={16} />
        </button>

        {/* RIGHT BUTTON */}
        <button
          ref={nextRef}
          className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white shadow border"
        >
          <IconChevronRight size={16} />
        </button>

        <Swiper
          modules={[Navigation]}
          spaceBetween={10}
          slidesPerView={5}
          onBeforeInit={(swiper: any) => {
            swiper.params.navigation.prevEl =
              prevRef.current;

            swiper.params.navigation.nextEl =
              nextRef.current;
          }}
          breakpoints={{
            320: {
              slidesPerView: 3,
            },
            640: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 6,
            },
          }}
        >

          {allDates.map(({ month, date }) => {

            const formattedDate = moment(
              date,
              "DD/MM/YYYY"
            );

            const isSelected =
              selectedDate === date;

            return (
              <SwiperSlide key={date}>

                <button
                  onClick={() => {
                    setSelectedMonth(month);
                    setSelectedDate(date);
                    setSelectedTime("");
                    setIsSubmitted(false);
                    setScheduleId(0);
                  }}
                  className={`w-full rounded-2xl border px-3 py-4 text-center transition-all duration-200 min-h-[110px]

                    ${
                      isSelected
                        ? "bg-primary text-background border-primary shadow-lg"
                        : "bg-background border-gray-200 hover:border-primary hover:shadow-md"
                    }
                  `}
                >

                  {/* MONTH */}
                  <div
                    className={`text-[11px] uppercase font-medium tracking-wide

                      ${
                        isSelected
                          ? "text-background/80"
                          : "text-gray-500"
                      }
                    `}
                  >
                    {formattedDate.format("MMM")}
                  </div>

                  {/* DATE */}
                  <div className="text-2xl font-bold mt-2">
                    {formattedDate.format("DD")}
                  </div>

                  {/* DAY */}
                  <div
                    className={`text-xs mt-2

                      ${
                        isSelected
                          ? "text-background/80"
                          : "text-gray-500"
                      }
                    `}
                  >
                    {formattedDate.format("ddd")}
                  </div>

                </button>

              </SwiperSlide>
            );
          })}

        </Swiper>

      </div>

      {/* 🔥 TIME SLOTS */}
      {timeSlots?.length > 0 && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-background p-4 rounded-lg">

          {timeSlots.map((slot, index) => {

            const isSelected =
              selectedTime === slot.slot;

            const isDisabled =
              slot.available_slot === 0;

            return (
              <button
                key={index}
                onClick={() => {
                  if (isDisabled) return;

                  setSelectedTime(slot.slot);
                  setIsSubmitted(false);
                  setScheduleId(slot.schedule_id);
                }}
                disabled={isDisabled}
                className={`
                  relative rounded-2xl border p-4 text-left transition-all duration-200 min-h-[120px]

                  ${
                    isSelected
                      ? "bg-primary text-background border-primary shadow-lg"
                      : isDisabled
                      ? "bg-gray-100 border-gray-200 opacity-60 cursor-not-allowed"
                      : "bg-background border-gray-200 hover:border-primary hover:shadow-md"
                  }
                `}
              >

                {/* BADGE */}
                <div
                  className={`
                    absolute top-3 right-3 text-[11px] px-2 py-1 rounded-full font-medium

                    ${
                      slot.available_slot > 0
                        ? isSelected
                          ? "bg-background/20 text-background"
                          : "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }
                  `}
                >
                  {slot.available_slot > 0
                    ? `${slot.available_slot} Left`
                    : "Full"}
                </div>

                {/* TIME */}
                <div
                  className={`
                    text-sm font-semibold pr-16 leading-6

                    ${
                      isSelected
                        ? "text-background"
                        : "text-gray-800"
                    }
                  `}
                >
                  {slot.slot}
                </div>

                {/* DAY */}
                <div
                  className={`
                    mt-2 text-sm

                    ${
                      isSelected
                        ? "text-background/80"
                        : "text-gray-500"
                    }
                  `}
                >
                  {slot.visit_day}
                </div>

                {/* STATUS */}
                <div
                  className={`
                    mt-4 flex items-center gap-2 text-xs font-medium

                    ${
                      isSelected
                        ? "text-background/90"
                        : isDisabled
                        ? "text-red-500"
                        : "text-green-600"
                    }
                  `}
                >
                  <span
                    className={`
                      w-2 h-2 rounded-full

                      ${
                        isDisabled
                          ? "bg-red-500"
                          : isSelected
                          ? "bg-background"
                          : "bg-green-500"
                      }
                    `}
                  />

                  {isDisabled
                    ? "No slots available"
                    : "Available for booking"}

                </div>

              </button>
            );
          })}

        </div>
      )}

      {/* 🔥 VALIDATION */}
      {isSubmitted &&
        (!selectedDate || !selectedTime) && (
          <div className="mt-4 bg-destructive/10 text-destructive p-3 rounded-md text-sm">

            <strong>! VALIDATION ERR!!</strong>

            <br />

            {!selectedDate && (
              <div>Please select a date</div>
            )}

            {!selectedTime && (
              <div>Please select a time slot</div>
            )}

          </div>
        )}

      {/* 🔥 BUTTON */}
      <button
        onClick={handleBooking}
        className="mt-6 w-full bg-primary text-background py-3 rounded-full"
      >
        Book Appointment
      </button>

      {/* 🔥 MODAL */}
      <AppointmentModal
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        isOpen={open}
        id={id}
        onClose={() => setOpen(false)}
        doctor={doctor}
        schedule_id={schedule_id}
      />

    </div>
  );
}