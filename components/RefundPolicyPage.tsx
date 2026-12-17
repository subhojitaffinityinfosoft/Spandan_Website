"use client";

import { motion } from "framer-motion";
import {
  IconShieldCheck,
  IconCalendarClock,
  IconFlask,
  IconCreditCard,
  IconScale,
  IconBadge,
  IconPhone,
  IconMail,
  IconUser,
  IconClockHour3,
  IconArrowRight,
} from "@tabler/icons-react";
import { PolicyCard, RefundCard } from "./PolicyCard";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function RefundPolicyPage() {
  return (
    <main className="bg-slate-50">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-gradient-to-r from-[#32226e] via-[#43308d] to-[#32226e]">

        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -left-20 h-96 w-96 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-24">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >

            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm text-white backdrop-blur">

              <IconShieldCheck className="h-4 w-4" />

              Refund & Cancellation

            </div>

            <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-tight text-white">

              Refund & Cancellation Policy

            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-violet-100">

              Spandan Advance Medicare (P) Ltd.
              &
              Spandan Diagnostic Centre (P) Ltd.

            </p>

            <div className="mt-8 inline-flex rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#32226e]">

              Last Updated • April 01, 2026

            </div>

          </motion.div>

        </div>

      </section>

      {/* ================= BODY ================= */}

      <section className="mx-auto max-w-6xl px-6 py-16">

        {/* Overview */}

        <PolicyCard
          icon={<IconShieldCheck className="h-6 w-6 text-[#32226e]" />}
          title="1. Overview"
        >

          <p>

            This Refund and Cancellation Policy (“Policy”) sets forth the
            terms and conditions governing cancellations, rescheduling,
            and refunds in relation to services offered by
            <strong> Spandan Advance Medicare (P) Ltd.</strong> &
            <strong> Spandan Diagnostic Centre (P) Ltd.</strong>
            (“Spandan”, “We”, “Us”, or “Our”).

          </p>

          <p className="mt-4">

            By availing any services through our platform, including
            doctor appointment bookings and diagnostic test scheduling,
            you acknowledge and agree to be bound by the provisions of
            this Policy.

          </p>

        </PolicyCard>

                {/* ================= Doctor Appointment ================= */}

        <PolicyCard
          icon={
            <IconCalendarClock
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="2. Doctor Appointment Booking"
        >
          <h3 className="text-lg font-semibold text-slate-800">
            Cancellation & Refund Conditions
          </h3>

          <p>
            Cancellation requests shall be evaluated based on the time
            remaining prior to the scheduled appointment.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <RefundCard
              color="border-green-200 bg-green-50 text-green-700"
              title="100% Refund"
              subtitle="Cancellation made 12 (twelve) hours or more prior."
            />

            <RefundCard
              color="border-amber-200 bg-amber-50 text-amber-700"
              title="50% Refund"
              subtitle="Cancellation made between 6 (six) to 12 (twelve) hours prior"
            />

            <RefundCard
              color="border-red-200 bg-red-50 text-red-700"
              title="No Refund"
              subtitle="Cancellation made less than 6 (six) hours prior or failure to attend"
            />
          </div>

          <div className="mt-10 rounded-2xl border border-violet-200 bg-violet-50 p-6">
            <div className="mb-3 flex items-center gap-3">
              <IconClockHour3
                size={22}
                className="text-[#32226e]"
              />

              <h3 className="text-lg font-semibold text-[#32226e]">
                Rescheduling
              </h3>
            </div>

            <p>
              Rescheduling of appointments shall be permitted only if
              requested at least{" "}
              <strong>6 (six) hours</strong> prior to the scheduled
              appointment time.
            </p>

            <p className="mt-3">
              Requests received beyond this period shall not be
              entertained.
            </p>
          </div>
        </PolicyCard>

        {/* ================= Diagnostic Test ================= */}

        <PolicyCard
          icon={
            <IconFlask
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="3. Diagnostic Test Booking"
        >
          <h3 className="text-lg font-semibold text-slate-800">
            Cancellation & Refund Conditions
          </h3>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <RefundCard
              color="border-green-200 bg-green-50 text-green-700"
              title="100% Refund"
              subtitle="Cancellation made 3 (three) hours or more prior to scheduled test time"
            />

            <RefundCard
              color="border-red-200 bg-red-50 text-red-700"
              title="No refund shall be granted Rescheduling"
              subtitle="Cancellation made less than 3 (three) hours prior or no-show"
            />
          </div>

          <div className="mt-10 rounded-2xl border border-violet-200 bg-violet-50 p-6">
            <div className="mb-3 flex items-center gap-3">
              <IconClockHour3
                size={22}
                className="text-[#32226e]"
              />

              <h3 className="text-lg font-semibold text-[#32226e]">
                Rescheduling
              </h3>
            </div>

            <p>
              Rescheduling of diagnostic services shall be permitted only
              if requested at least{" "}
              <strong>3 (three) hours</strong> prior to the scheduled
              diagnostic test time.
            </p>

            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="font-medium text-red-700">
                Once sample collection has been initiated or the
                diagnostic process has commenced, no refund shall be
                applicable under any circumstances.
              </p>
            </div>
          </div>
        </PolicyCard>

                {/* ================= Refund Processing ================= */}

        <PolicyCard
          icon={
            <IconCreditCard
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="4. Refund Processing"
        >
          <p>
            All eligible refunds shall be processed through the original
            mode of payment within a standard processing timeline of
            <strong> 5–7 business days.</strong>
          </p>

          {/* <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-6">
            <div className="flex items-start gap-3">
              <IconBadge
                size={24}
                className="mt-1 text-green-700"
              />

              <div>
                <h4 className="font-semibold text-green-800">
                  Refund Processing Timeline
                </h4>

                <p className="mt-2 text-green-700">
                  Eligible refunds are initiated after successful
                  verification and are credited back to the original
                  payment method within the standard processing period.
                </p>
              </div>
            </div>
          </div> */}

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <div className="flex items-start gap-3">
              <IconArrowRight
                size={22}
                className="mt-1 text-amber-700"
              />

              <div>
                <h4 className="font-semibold text-amber-800">
                  Important Note
                </h4>

                <p className="mt-2 text-amber-700">
                  Spandan reserves the right to deduct applicable payment
                  gateway charges, statutory taxes, or administrative
                  charges wherever applicable.
                </p>
              </div>
            </div>
          </div>
        </PolicyCard>

        {/* ================= Payment Gateway ================= */}

        <PolicyCard
          icon={
            <IconShieldCheck
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="5. Payment Gateway"
        >
          <p>
            All financial transactions are processed through secure third-party payment gateways, including but not limited,
            <strong> Razorpay.</strong>
          </p>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <div className="flex items-start gap-3">
              <IconShieldCheck
                size={24}
                className="mt-1 text-blue-700"
              />

              <div>
                <h4 className="font-semibold text-blue-800">
                  Secure Payment Processing
                </h4>

                <p className="mt-2 text-blue-700">
                 Spandan does not store sensitive financial credentials such as card numbers, CVV, or banking details.
                </p>
              </div>
            </div>
          </div>
        </PolicyCard>

        {/* ================= Exceptional Cases ================= */}

        <PolicyCard
          icon={
            <IconBadge
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="6. Exceptional Cases"
        >
          <p>
           Notwithstanding the above provisions, refunds may be considered under exceptional circumstances, including but not limited to
          </p>

          <div className="mt-8 space-y-4">

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="mt-1 h-3 w-3 rounded-full bg-green-600" />

              <p>
              Cancellation initiated by Spandan due to operational or medical exigencies
              </p>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="mt-1 h-3 w-3 rounded-full bg-blue-600" />

              <p>
               Technical errors resulting in failed transactions or duplicate payments
              </p>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="mt-1 h-3 w-3 rounded-full bg-violet-600" />

              <p>
                Any other scenario deemed appropriate at the sole and absolute discretion of Spandan management
              </p>
            </div>

          </div>
        </PolicyCard>

        {/* ================= Limitation of Liability ================= */}

        <PolicyCard
          icon={
            <IconScale
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="7. Limitation of Liability"
        >
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">

            <p className="leading-8 text-red-700">
             Spandan shall not be held liable for any indirect, incidental, or consequential damages arising out of cancellations, delays, or inability to provide services.
            </p>

          </div>
        </PolicyCard>

        {/* ================= Governing Law ================= */}

        <PolicyCard
          icon={
            <IconScale
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="8. Governing Law & Jurisdiction"
        >
          <p>
            This Policy shall be governed by and construed in accordance with the laws of India.
          </p>

          <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50 p-6">

            <h4 className="font-semibold text-indigo-800">
              Jurisdiction
            </h4>

            <p className="mt-3 text-indigo-700 leading-8">
             Any disputes arising out of or in connection with this Policy shall be governed by the laws of India. Jurisdiction shall lie with the competent courts at the location of the registered office of Spandan or the place where the services were rendered, as may be applicable under law.
            </p>

          </div>
        </PolicyCard>

           {/* ================= Final Decision ================= */}

        <PolicyCard
          icon={
            <IconScale
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="9. Final Decision Authority"
        >
          <div className="rounded-2xl border border-violet-200 bg-violet-50 p-6">
            <p className="leading-8 text-slate-700">
              All interpretations, decisions, and determinations under
              this Policy shall rest solely with
              <strong> Spandan Advance Medicare (P) Ltd.</strong> &
              <strong> Spandan Diagnostic Centre (P) Ltd.</strong>,
              whose decision shall be final and binding upon all users
              availing services through the platform.
            </p>
          </div>
        </PolicyCard>

        {/* ================= Contact ================= */}

        <PolicyCard
          icon={
            <IconPhone
              size={28}
              stroke={2}
              className="text-[#32226e]"
            />
          }
          title="10. Contact for Refunds"
        >
          <div className="grid gap-6 md:grid-cols-3">

            {/* Name */}

            <motion.div
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-[#32226e]">

                <IconUser size={28} />

              </div>

              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Contact Person
              </p>

              <h3 className="mt-2 text-xl font-semibold text-slate-800">
                Sourav Das
              </h3>
            </motion.div>

            {/* Email */}

            <motion.div
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-[#32226e]">

                <IconMail size={28} />

              </div>

              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Email Address
              </p>

              <a
                href="mailto:accounts.ho@spandanhospital.in"
                className="mt-2 block break-all text-lg font-semibold text-[#32226e] hover:underline"
              >
                accounts.ho@spandanhospital.in
              </a>
            </motion.div>

            {/* Phone */}

            <motion.div
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-[#32226e]">

                <IconPhone size={28} />

              </div>

              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Phone Number
              </p>

              <a
                href="tel:+919474714285"
                className="mt-2 block text-lg font-semibold text-[#32226e] hover:underline"
              >
                +91 94747 14285
              </a>
            </motion.div>

          </div>

          {/* Help Box */}

          <div className="mt-10 rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 to-indigo-50 p-8">

            <h3 className="text-xl font-semibold text-[#32226e]">
              Need Assistance?
            </h3>

            <p className="mt-3 leading-8 text-slate-600">
              If you have any questions regarding cancellations,
              refunds, payment processing, or appointment
              rescheduling, our Accounts Department will be happy to
              assist you during our regular business hours.
            </p>

          </div>

        </PolicyCard>

            {/* ================= Footer ================= */}

     
        </section>  
         <footer className="border-t border-slate-200 bg-white">

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-center md:flex-row">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#32226e]">
              Spandan Advance Medicare (P) Ltd.
            </span>{" "}
            &{" "}
            <span className="font-semibold text-[#32226e]">
              Spandan Diagnostic Centre (P) Ltd.
            </span>
            . All Rights Reserved.
          </p>

          <div className="rounded-full bg-violet-100 px-5 py-2 text-sm font-medium text-[#32226e]">
            Refund & Cancellation Policy
          </div>

        </div>

      </footer>
        </main>
        )
}