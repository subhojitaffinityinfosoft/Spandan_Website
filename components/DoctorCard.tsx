"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { encryptParam } from "@/lib/routeCrypto";
import { DoctorList } from "@/types/doctor";

import {
  IconStethoscope,
  IconClock,
  IconUser,
  IconCalendarEvent,
} from "@tabler/icons-react";
import { useState } from "react";


export default function DoctorCard({
  doctor,
}: {
  doctor: DoctorList;
}) {
  // console.log(doctor.doctor_id)
  // console.log("doctor.doctor_id")
  const encrypted_doctor_id = encryptParam(doctor.doctor_id);
  const [imageSrc, setImageSrc] = useState(doctor.doctor_image || "/images/dummy-doctor.jpg");

  return (

    <motion.div

      whileHover={{
        y:-8
      }}

      transition={{
        type:"spring",
        stiffness:260,
        damping:18
      }}


      className="
      group
      relative
      rounded-2xl
      overflow-hidden
      bg-background
      border
      border-gray-100
      shadow-sm
      hover:shadow-2xl
      transition-all
      duration-300
      flex
      flex-col
      "

    >




      {/* IMAGE */}


      <div

        className="
        relative
        h-[210px]
        w-full
        overflow-hidden
        shrink-0
        "

      >


        <motion.div

          whileHover={{
            scale:1.08
          }}

          transition={{
            duration:.5
          }}

          className="
          h-full
          w-full
          "

        >


          <Image
            src={imageSrc}
            alt={doctor.doctor_name}
            fill
            className=""
            sizes="(max-width:768px) 100vw,33vw"
            onError={() => {
               setImageSrc("/images/dummy-doctor.jpg");
            }}
          />


        </motion.div>





        {/* Availability */}


        <div

          className="
          absolute
          top-3
          left-3
          bg-background/90
          backdrop-blur
          rounded-full
          px-3
          py-1
          text-[11px]
          flex
          items-center
          gap-1
          shadow-sm
          "

        >

          <span

            className={`
            h-2
            w-2
            rounded-full

            ${
              (doctor.is_online_active && doctor.booking_details)
              ?
              "bg-success animate-pulse"
              :
              "bg-gray-400"
            }

            `}

          />


          {/* {
            (doctor.is_online_active && doctor.booking_details)
            ?
            "Available"
            :
            "Offline"
          } */}

            {doctor.unit_name}

        </div>







        {/* Fee */}


        <div

          className="
          absolute
          bottom-3
          right-3
          "

        >


          <div

            className="
            bg-background/90
            backdrop-blur
            rounded-full
            px-3
            py-1.5
            shadow-md
            border
            border-primary/10
            flex
            items-end
            gap-1
            "

          >


            <span className="
            text-[10px]
            text-gray-500
            ">

              Fee

            </span>


            <span className="
            text-sm
            font-bold
            text-primary
            ">

              ₹{doctor.online_fees}

            </span>


            <span className="
            text-[10px]
            text-gray-400
            ">

              /visit

            </span>



          </div>


        </div>


      </div>









      {/* CONTENT */}


      <div

        className="
        p-4
        flex
        flex-col
        flex-1
        "

      >



        {/* Doctor info */}


        <div>



          <h3

            className="
            text-lg
            font-semibold
            text-gray-900
            "

          >

            {doctor.doctor_name}


          </h3>






          <div

            className="
            mt-2
            flex
            gap-2
            text-sm
            text-gray-600
            "

          >


            <IconStethoscope

              size={16}

              className="
              text-primary
              mt-0.5
              "

            />


            <div>


              <div className="text-xs">

                {doctor.department_name}

              </div>



              <div

                className="
                text-gray-500
                "

              >

                {doctor.degree}

              </div>



            </div>


          </div>




          {
            doctor.doctor_experience &&


            <div

              className="
              mt-3
              flex
              items-center
              gap-2
              text-sm
              text-gray-600
              "

            >

              <IconClock size={16}/>


              <span>

                {doctor.doctor_experience}
                {" "}experience

              </span>


            </div>


          }



        </div>







        {/* Bottom CTA fixed area */}



        <div

          className="
          mt-auto
          pt-5
          "

        >



        {

          doctor?.booking_details_list?.length > 0 ?


          (

            <div

              className="
              flex
              gap-3
              h-11
              "

            >



              <Link

                href={`/appointment/${encrypted_doctor_id}`}

                className="
                flex-1
                "

              >


                <motion.button


                  whileTap={{
                    scale:.97
                  }}


                  className="
                  h-full
                  w-full
                  rounded-xl
                  bg-primary
                  text-background
                  text-sm
                  font-medium
                  flex
                  items-center
                  justify-center
                  gap-2
                  hover:bg-primary/90
                  transition
                  "

                >


                  <IconCalendarEvent size={16}/>


                  Book Appointment



                </motion.button>



              </Link>





              {/* <button

                className="
                h-11
                w-11
                rounded-xl
                border
                border-gray-200
                flex
                items-center
                justify-center
                hover:bg-gray-50
                "

              >

                <IconUser size={18}/>


              </button> */}



            </div>



          )


          :


          (



            <div

              className="
              h-11
              rounded-xl
              border
              border-tertiary/20
              bg-tertiary/5
              flex
              items-center
              gap-3
              px-3
              "

            >


              <div

                className="
                h-7
                w-7
                rounded-full
                bg-tertiary/10
                flex
                items-center
                justify-center
                "

              >


                <IconCalendarEvent

                  size={15}

                  className="
                  text-tertiary
                  "

                />


              </div>




              <div>


                <p

                  className="
                  text-xs
                  font-semibold
                  text-tertiary
                  "

                >

                  Schedule unavailable


                </p>



                <p

                  className="
                  text-[11px]
                  text-gray-500
                  "

                >

                  Slots will be updated soon


                </p>



              </div>



            </div>



          )

        }



        </div>



      </div>




    </motion.div>

  );

}