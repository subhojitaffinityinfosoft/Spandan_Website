"use client";

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";

import {
  IconSearch,
  IconChevronUp,
  IconChevronDown,
  IconChevronsLeft,
  IconChevronsRight,
  IconEye,
  IconX,
} from "@tabler/icons-react";

import { useEffect, useState } from "react";

import { useQuery } from "@tanstack/react-query";

import moment from "moment";
import Link from "next/link";
import Image from "next/image";

import { AppointmentDetails } from "@/types/appointmentList";
import { DoctorList } from "@/types/doctor";

import { getDoctorByDoctorId } from "@/services/getDoctorByDoctorId";

import Modal from "./CancelModal";
import InfoRow from "./InfoRow";
import HtmlRenderer from "./HtmlRenderer";
import { useBookingCancel } from "@/hooks/useBookingCancel";
import { toast } from "sonner";
import {motion} from 'framer-motion'
import { calculateRefundAmount } from "@/lib/globalFunc";
export default function PatientsTable({
  data,
}: {
  data: AppointmentDetails[];
}) {
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
   const [tableData, setTableData] =
    useState<AppointmentDetails[]>(data);
  const [sorting, setSorting] = useState<any>([]);
  const [globalFilter, setGlobalFilter] =
    useState("");

  const [selectedPatient, setSelectedPatient] =
    useState<AppointmentDetails | null>(null);

  const [doctor_dtls, setDoctorDetails] =
    useState<DoctorList | null>(null);

  const { mutate: mutateBookingCancel, isPending: isPendingBookingCancel} = useBookingCancel();
  /*
   |--------------------------------------------------------------------------
   | FETCH DOCTOR DETAILS
   |--------------------------------------------------------------------------
   */

   useEffect(() => {
      setTableData(data);
    }, [data]);

  const {
    data: md_user_data,
    refetch: refetchUserData,
    isFetching,
    error,
  } = useQuery({
    queryKey: [
      "doctor",
      selectedPatient?.doctor_id,
    ],

    queryFn: () =>
      getDoctorByDoctorId({
        api_name: `/api/doctorList/${selectedPatient?.doctor_id}`,
      }),

    staleTime: 1000 * 60 * 5,

    enabled: false,
  });

  /*
   |--------------------------------------------------------------------------
   | FETCH WHEN MODAL OPENS
   |--------------------------------------------------------------------------
   */

  useEffect(() => {
      console.log(selectedPatient);
    if (!selectedPatient) {
      setDoctorDetails(null);
      return;
    }

    refetchData();
  }, [selectedPatient]);

  /*
   |--------------------------------------------------------------------------
   | API CALL
   |--------------------------------------------------------------------------
   */

  const refetchData = async () => {
    try {
      const response = await refetchUserData();

      if (!response.error) {
        setDoctorDetails(
          response.data?.doctor
        );
      }
    } catch (err) {
      console.log(err);
    }
  };

  /*
   |--------------------------------------------------------------------------
   | TABLE COLUMNS
   |--------------------------------------------------------------------------
   */

  const columns: ColumnDef<AppointmentDetails>[] =
    [
      {
        accessorKey: "name",

        header: "Patient",

        cell: ({ row }) => (
          <div className="font-medium text-gray-900">
            {row.original.name}
          </div>
        ),
      },

      {
        accessorKey: "mobile",

        header: "Mobile",

        cell: ({ row }) => (
          <span className="text-gray-500">
            {row.original.mobile || "N/A"}
          </span>
        ),
      },

      {
        accessorKey: "gender_id",

        header: "Gender",

        cell: ({ row }) => (
          <span className="text-gray-500">
            {row.original.gender_id || "N/A"}
          </span>
        ),
      },

      {
        accessorKey: "age",

        header: "Age",

        cell: ({ row }) => (
          <span className="text-gray-500">
            {row.original.age || "N/A"}
          </span>
        ),
      },
      {
        accessorKey: "appointment_no",

        header: "Appointment No.",

        cell: ({ row }) => (
          <div className="font-medium text-gray-900">
            {row.original.appointment_no}
          </div>
        ),
      },

      {
        accessorKey: "book_date_time",

        header: "Appointment Date",

        cell: ({ row }) => (
          <span className="text-gray-500">
            {row.original.book_date_time
              ? moment(
                  row.original.book_date_time,
                  "YYYY-MM-DD hh:mm:aa"
                ).format("DD/MM/YYYY")
              : "N/A"}
          </span>
        ),
      },

      {
        accessorKey: "appointment_slot",

        header: "Appointment Slot",

        cell: ({ row }) => (
          <span className="text-gray-500">
            {row.original.appointment_slot ||
              "N/A"}
          </span>
        ),
      },

      {
        accessorKey: "payment_id",

        header: "Action",

        cell: ({ row }) => {

          const patient = row.original;
          const slot = patient.appointment_slot || "";
          const endTime = slot.split("-")[0]?.trim();
          const appointmentEndDateTime =moment(`${moment(patient.book_date_time,"YYYY-MM-DD hh:mm:aa").format("YYYY-MM-DD")} ${endTime}`,"YYYY-MM-DD hh:mm A");
          const isExpired =appointmentEndDateTime.isBefore(moment());
          return row.original.payment_id ? (
           <div className="flex items-center gap-2">

              {/* VIEW */}
              <Link
                href={`/main/payment-status/${row.original.payment_id}`}
                className="
                  group flex h-9 w-9 items-center justify-center
                  rounded-xl bg-primary text-background
                  shadow-sm transition-all duration-200
                  hover:scale-105 hover:shadow-md
                "
              >
                <IconEye
                  size={17}
                  className="
                    transition-transform duration-200
                    group-hover:scale-110
                  "
                />
              </Link>

              {/* CANCEL */}
              { patient.is_payment == 'C' ? <>
                <span
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-amber-200
                  bg-amber-50 px-3 py-1.5
                  text-[10px] font-semibold
                  text-amber-700 shadow-sm
                "
              >
                <span className="relative flex h-2 w-2">

                  <span
                    className="
                      absolute inline-flex h-full w-full
                      animate-ping rounded-full
                      bg-amber-400 opacity-75
                    "
                  />

                  <span
                    className="
                      relative inline-flex h-2 w-2
                      rounded-full bg-amber-500
                    "
                  />

                </span>

                Booking Canceled
              </span>
                </> : patient.is_payment == 'F' ? <>
                 <span
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-amber-200
                  bg-amber-50 px-3 py-1.5
                  text-[10px] font-semibold
                  text-amber-700 shadow-sm
                "
              >
                <span className="relative flex h-2 w-2">

                  <span
                    className="
                      absolute inline-flex h-full w-full
                      animate-ping rounded-full
                      bg-amber-400 opacity-75
                    "
                  />

                  <span
                    className="
                      relative inline-flex h-2 w-2
                      rounded-full bg-amber-500
                    "
                  />

                </span>

                Booking Failed
              </span>
                </> : !isExpired && <button
                onClick={() =>
                  setSelectedPatient(patient)
                }
                className="
                  group flex p-2 items-center justify-center
                  rounded-xl bg-destructive
                  text-background shadow-sm
                  transition-all duration-200
                  hover:scale-105 hover:shadow-md
                "
              >
                <IconX className="h-4 w-4" />&nbsp;
                Cancel Booking
              </button>}

            </div>
          ) : (
            <span
              className="
                inline-flex items-center gap-2
                rounded-full border border-amber-200
                bg-amber-50 px-3 py-1.5
                text-[10px] font-semibold
                text-amber-700 shadow-sm
              "
            >
              <span className="relative flex h-2 w-2">

                <span
                  className="
                    absolute inline-flex h-full w-full
                    animate-ping rounded-full
                    bg-amber-400 opacity-75
                  "
                />

                <span
                  className="
                    relative inline-flex h-2 w-2
                    rounded-full bg-amber-500
                  "
                />

              </span>

              Payment Not Done
            </span>
          );
        },
      },
    ];

  /*
   |--------------------------------------------------------------------------
   | TABLE
   |--------------------------------------------------------------------------
   */

  const table = useReactTable({
    data: tableData,
    columns,

    state: {
      sorting,
      globalFilter,
    },

    onSortingChange: setSorting,

    onGlobalFilterChange: setGlobalFilter,

    getCoreRowModel:
      getCoreRowModel(),

    getSortedRowModel:
      getSortedRowModel(),

    getFilteredRowModel:
      getFilteredRowModel(),

    getPaginationRowModel:
      getPaginationRowModel(),
  });

  return (
    <div className="mt-6">

      {/* TABLE */}
      <div
        className="
          overflow-hidden rounded-2xl
          border border-gray-100
          bg-background shadow-sm
        "
      >

        {/* HEADER */}
        <div
          className="
            flex items-center justify-between
            border-b p-5
          "
        >
          <div>

            <h3
              className="
                text-lg font-semibold text-gray-900
              "
            >
              Recent Patients
            </h3>

            <p className="text-sm text-gray-500">
              Manage patient appointments
            </p>

          </div>

          {/* SEARCH */}
          <div className="relative">

            <IconSearch
              size={16}
              className="
                absolute left-3 top-2.5
                text-gray-400
              "
            />

            <input
              value={globalFilter ?? ""}

              onChange={(e) =>
                setGlobalFilter(
                  e.target.value
                )
              }

              placeholder="Search patient..."

              className="
                rounded-lg border
                border-foreground/20
                py-2 pr-3 pl-9 text-sm
                outline-none
                focus:ring-2 focus:ring-primary/20
              "
            />

          </div>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead
              className="
                sticky top-0
                bg-gray-50 text-gray-600
              "
            >
              {table
                .getHeaderGroups()
                .map((headerGroup) => (
                  <tr key={headerGroup.id}>

                    {headerGroup.headers.map(
                      (header) => {
                        const sort =
                          header.column.getIsSorted();

                        return (
                          <th
                            key={header.id}

                            onClick={header.column.getToggleSortingHandler()}

                            className="
                              cursor-pointer select-none
                              bg-primary px-5 py-3
                              text-left font-medium
                              text-background
                            "
                          >
                            <div className="flex items-center gap-1">

                              {flexRender(
                                header.column.columnDef
                                  .header,
                                header.getContext()
                              )}

                              {sort === "asc" && (
                                <IconChevronUp size={14} />
                              )}

                              {sort === "desc" && (
                                <IconChevronDown size={14} />
                              )}

                            </div>
                          </th>
                        );
                      }
                    )}

                  </tr>
                ))}
            </thead>

            <tbody>

              {table
                .getRowModel()
                .rows.map((row) => (
                  <tr
                    key={row.id}

                    className="
                      border-t border-b
                      border-b-foreground/5
                      transition hover:bg-gray-50
                    "
                  >
                    {row
                      .getVisibleCells()
                      .map((cell) => (
                        <td
                          key={cell.id}
                          className="px-5 py-1"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                  </tr>
                ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div
          className="
            flex items-center justify-between
            p-4 text-sm
          "
        >
          <div className="text-gray-500">
            Page{" "}
            {table.getState().pagination
              .pageIndex + 1}{" "}
            of {table.getPageCount()}
          </div>

          <div className="flex items-center gap-2">

            <button
              onClick={() =>
                table.previousPage()
              }

              disabled={
                !table.getCanPreviousPage()
              }

              className="
                flex items-center gap-1
                rounded-lg border
                px-3 py-1.5
                hover:bg-gray-50
                disabled:opacity-40
              "
            >
              <IconChevronsLeft size={16} />
              Prev
            </button>

            <button
              onClick={() =>
                table.nextPage()
              }

              disabled={
                !table.getCanNextPage()
              }

              className="
                flex items-center gap-1
                rounded-lg border
                px-3 py-1.5
                hover:bg-gray-50
                disabled:opacity-40
              "
            >
              Next
              <IconChevronsRight size={16} />
            </button>

          </div>

        </div>

      </div>

      {/* MODAL */}
      <Modal title={"Booking Cancel"}
        open={!!selectedPatient}
        onClose={() =>
          setSelectedPatient(null)
        }
        size="lg"
      >

        {isFetching ? (

          /* LOADER */
          <div
            className="
              flex min-h-[450px]
              flex-col items-center
              justify-center gap-5
            "
          >

            <div className="relative">

              <div
                className="
                  h-16 w-16 rounded-full
                  border-4 border-primary/20
                "
              />

              <div
                className="
                  absolute inset-0
                  h-16 w-16 animate-spin
                  rounded-full border-4
                  border-transparent
                  border-t-primary
                "
              />

            </div>

            <div className="text-center">

              <h3
                className="
                  text-lg font-semibold
                  text-foreground
                "
              >
                Loading Doctor Details
              </h3>

              <p
                className="
                  mt-1 text-sm text-foreground/60
                "
              >
                Please wait while we fetch
                appointment data...
              </p>

            </div>

          </div>

        ) : (
          selectedPatient && (
            <div
              className="
                overflow-hidden rounded-[28px]
                border border-white/10
                bg-background shadow-2xl
              "
            >
              {/* TOP SECTION */}
              <div
                className="
                  relative overflow-hidden
                  bg-gradient-to-br
                  from-primary via-primary to-primary/80
                  px-7 py-8 text-background
                "
              >
                {/* Glow */}
                <div
                  className="
                    absolute -top-16 -right-16
                    h-52 w-52 rounded-full
                    bg-white/10 blur-3xl
                  "
                />

                <div
                  className="
                    absolute -bottom-20 -left-10
                    h-44 w-44 rounded-full
                    bg-white/5 blur-3xl
                  "
                />

                <div
                  className="
                    relative flex items-center gap-5
                  "
                >
                  {/* IMAGE */}
                  <div
                    className="
                      relative h-16 w-16
                      overflow-hidden rounded-2xl
                      border border-white/30
                      bg-white/10 backdrop-blur
                    "
                  >
                    <Image
                      src={
                        doctor_dtls?.doctor_image ||
                        "/images/dummy-doctor.jpg"
                      }
                      height={64}
                      width={64}
                      alt="doctor"
                      className="
                        h-full w-full object-cover
                      "
                    />
                  </div>

                  {/* INFO */}
                  <div className="flex-1">
                    <h2
                      className="
                        text-2xl font-bold
                        tracking-tight
                      "
                    >
                      {doctor_dtls?.doctor_name}
                    </h2>

                    <p
                      className="
                        mt-1 text-sm
                        text-background/70
                      "
                    >
                      Appointment Cancellation
                    </p>

                    {doctor_dtls?.about && (
                      <div
                        className="
                          mt-2 line-clamp-2
                          text-xs text-background/70
                        "
                      >
                        <HtmlRenderer
                          htmlContent={
                            doctor_dtls.about
                          }
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* BODY */}
              <div
                className="
                  space-y-6 bg-background
                  px-7 py-7
                "
              >
                {/* ALERT */}
                <div
                  className="
                    rounded-2xl border
                    border-red-200 bg-red-50
                    p-4
                  "
                >
                  <div className="flex gap-3">
                    <div
                      className="
                        mt-0.5 flex h-8 w-8
                        items-center justify-center
                        rounded-full
                        bg-red-100
                      "
                    >
                      <IconX
                        size={16}
                        className="text-red-600"
                      />
                    </div>

                    <div>
                      <h4
                        className="
                          text-sm font-semibold
                          text-red-700
                        "
                      >
                        Cancel Appointment
                      </h4>

                      <p
                        className="
                          mt-1 text-xs leading-6
                          text-red-600
                        "
                      >
                        Once cancelled, this booking
                        may not be recoverable.
                        Please confirm carefully
                        before proceeding.
                      </p>
                    </div>
                  </div>
                </div>

                {/* DETAILS CARD */}
                <div
                  className="
                    rounded-3xl border
                    border-foreground/10
                    bg-foreground/[0.02]
                    p-5
                  "
                >
                  <div className="grid gap-1">
                    <InfoRow
                      label="Patient"
                      value={selectedPatient.name}
                    />

                    <InfoRow
                      label="Mobile"
                      value={
                        selectedPatient.mobile ||
                        "N/A"
                      }
                    />

                    <InfoRow
                      label="Gender"
                      value={
                        selectedPatient.gender_id ||
                        "N/A"
                      }
                    />

                    <InfoRow
                      label="Age"
                      value={
                        selectedPatient.age
                          ? `${selectedPatient.age} Years`
                          : "N/A"
                      }
                    />

                    <InfoRow
                      label="Appointment Date"
                      value={moment(
                        selectedPatient.book_date_time
                      ).format("DD MMM YYYY")}
                    />

                    <InfoRow
                      label="Appointment Slot"
                      value={
                        selectedPatient.appointment_slot ||
                        "N/A"
                      }
                    />

                    <InfoRow
                      label="Paid Amount"
                      value={'₹ '+selectedPatient.amount?.toString()}
                    />
                    <InfoRow
                      label="Refund Amount"
                      value={'₹ '+calculateRefundAmount(selectedPatient)?.refundAmount}
                    />
                    
                  </div>
                </div>

                {/* TERMS */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  className="
                    rounded-3xl border
                    border-primary/10
                    bg-primary/[0.03]
                    p-5
                  "
                >
                  <label
                    className="
                      flex cursor-pointer
                      items-start gap-4
                    "
                  >
                    {/* CUSTOM CHECKBOX */}
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      className="relative mt-0.5"
                    >
                      <input
                        type="checkbox"
                        checked={isTermsAccepted}
                        onChange={(e) =>
                          setIsTermsAccepted(
                            e.target.checked
                          )
                        }
                        className="peer sr-only"
                      />

                      <div
                        className="
                          flex h-5 w-5
                          items-center justify-center
                          rounded-md border-2
                          border-primary/30
                          bg-background
                          transition-all duration-200

                          peer-checked:border-primary
                          peer-checked:bg-primary
                        "
                      >
                        <motion.svg
                          initial={false}
                          animate={{
                            scale: isTermsAccepted
                              ? 1
                              : 0,
                          }}
                          transition={{
                            duration: 0.15,
                          }}
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3 w-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </motion.svg>
                      </div>
                    </motion.div>

                    {/* TEXT */}
                    <div className="flex-1">
                      <p
                        className="
                          text-sm font-medium
                          leading-7 text-foreground
                        "
                      >
                        I agree to the{" "}

                        <Link
                          href="/refund-policy"
                          target="_blank"
                          className="
                            font-semibold text-primary
                            underline underline-offset-4
                            transition hover:opacity-80
                          "
                        >
                          Refund Policy
                        </Link>

                        {" "}and{" "}

                        <Link
                          href="/privacy-policy"
                          target="_blank"
                          className="
                            font-semibold text-primary
                            underline underline-offset-4
                            transition hover:opacity-80
                          "
                        >
                          Privacy Policy
                        </Link>

                        .
                      </p>

                      <p
                        className="
                          mt-1 text-xs
                          leading-6 text-foreground/60
                        "
                      >
                        You must accept these terms
                        before cancelling this
                        appointment.
                      </p>
                    </div>
                  </label>
                </motion.div>

                {/* ACTIONS */}
                <div
                  className="
                    flex justify-end gap-3
                    pt-2
                  "
                >
                  {/* CLOSE */}
                  <button
                    onClick={() => {
                      setSelectedPatient(null);
                      setIsTermsAccepted(false);
                    }}
                    className="
                      rounded-2xl border
                      border-foreground/10
                      px-5 py-3 text-sm
                      font-medium transition-all
                      hover:bg-foreground/5
                    "
                  >
                    Close
                  </button>

                  {/* CANCEL */}
                  <motion.button
                    whileHover={
                      isTermsAccepted
                        ? { scale: 1.02 }
                        : {}
                    }
                    whileTap={
                      isTermsAccepted
                        ? { scale: 0.98 }
                        : {}
                    }
                    onClick={() => {
                      mutateBookingCancel(
                        {
                          api_name:
                            "/api/bookingCancel",
                          payload: {
                            payment_id:
                              selectedPatient?.payment_id,
                          },
                        },
                        {
                          onSuccess: (
                            response
                          ) => {
                            if (
                              response?.suc == 1
                            ) {
                              setTableData(
                                (prev) =>
                                  prev.map(
                                    (item) =>
                                      item.payment_id ===
                                      selectedPatient?.payment_id
                                        ? {
                                            ...item,
                                            is_payment:
                                              "C",
                                          }
                                        : item
                                  )
                              );

                              toast.success(
                                "Booking canceled successfully"
                              );

                              setSelectedPatient(
                                null
                              );

                              setDoctorDetails(
                                null
                              );

                              setIsTermsAccepted(
                                false
                              );
                            } else {
                              toast.error(
                                response?.msg
                              );
                            }
                          },

                          onError: (
                            error
                          ) => {
                            // console.log(error)
                            // console.error("Error:",error);
                            toast.error("Something went wrong,Please try again later!!");
                          },
                        }
                      );
                    }}
                    disabled={
                      isPendingBookingCancel ||
                      !isTermsAccepted
                    }
                    className={`
                      relative flex
                      min-w-[190px]
                      items-center
                      justify-center gap-2
                      overflow-hidden
                      rounded-2xl
                      px-5 py-3
                      text-sm font-semibold
                      transition-all duration-300

                      ${
                        isTermsAccepted
                          ? `
                            bg-destructive
                            text-background
                            shadow-lg
                            hover:shadow-xl
                          `
                          : `
                            cursor-not-allowed
                            bg-gray-200
                            text-gray-500
                          `
                      }
                    `}
                  >
                    {isPendingBookingCancel ? (
                      <>
                        <span
                          className="
                            h-4 w-4 animate-spin
                            rounded-full border-2
                            border-background/30
                            border-t-background
                          "
                        />

                        <span>
                          Cancelling...
                        </span>
                      </>
                    ) : (
                      <>
                        <IconX size={16} />

                        <span>
                          Cancel Booking
                        </span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          )
        )}

      </Modal>

    </div>
  );
}