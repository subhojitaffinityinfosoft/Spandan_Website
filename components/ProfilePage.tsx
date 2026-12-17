"use client";

import { motion } from "framer-motion";
import {
  IconUser,
  IconCircleCheckFilled,
  IconEdit,
  IconPhone,
  IconMail,
  IconLock,
} from "@tabler/icons-react";
import { useAccountStore } from "@/store/useAccount";

export default function ProfilePage() {
  const user = useAccountStore((s) => s.account_dtls);

  return (
    <div className="min-h-[calc(100vh-90px)]  p-4 md:p-6">
      <div className="mx-auto max-w-6xl">


        {/* Dashboard */}

        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
                      {/* Left Profile Card */}

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .4 }}
            className="overflow-hidden rounded-3xl bg-background shadow-sm"
          >

            {/* Cover */}

            <div className="relative h-20 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">

              <div className="absolute -bottom-9 left-1/2 -translate-x-1/2">

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                >

                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-background bg-background ">

                    {user?.avatar ? (
                      <img
                        src={user?.avatar}
                        alt={user?.name}
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      <IconUser
                        size={40}
                        className="text-indigo-600"
                      />
                    )}

                  </div>

                  {user?.mobile_verified_at && (
                    <div className="absolute bottom-1 right-1 rounded-full bg-emerald-500 p-1.5 shadow-lg">

                      <IconCircleCheckFilled
                        size={16}
                        className="text-white"
                      />

                    </div>
                  )}

                </motion.div>

              </div>

            </div>

            {/* User */}

            <div className="px-6 pt-16 pb-6 text-center">

              <h2 className="text-2xl font-bold">
                {user?.name}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Patient ID #{user?.id}
              </p>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">

                <span className="h-2 w-2 rounded-full bg-emerald-500" />

                Active Account

              </span>

            </div>

            {/* Divider */}

            <div className="border-t border-t-foreground/10" />
                        <div className="space-y-3 p-6">

              <div className="flex flex-row items-center justify-between">

                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Account Status
                </p>

                <p className=" font-medium text-xs text-emerald-600">
                  {user?.mobile_verified_at
                    ? "Verified"
                    : "Pending Verification"}
                </p>

              </div>

               <div className="flex flex-row items-center justify-between">

                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Role
                </p>

                <p className="font-medium text-xs">
                  Patient
                </p>

              </div>

               <div className="flex flex-row items-center justify-between">

                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Member Since
                </p>

                <p className="font-medium text-xs">
                  {new Date(user?.created_at).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>

              </div>

            </div>

          </motion.div>
                    {/* Right Content */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .4 }}
            className="rounded-3xl  bg-background p-6 "
          >

            {/* Part 2 starts here */}
                        {/* Personal Information */}

            <div>

              <div className="mb-8 flex items-center justify-between">

                <div>
                  <h2 className="text-2xl font-bold">
                    Personal Information
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Your basic account information.
                  </p>
                </div>

              </div>

              {/* Information Card */}

              <div className="overflow-hidden rounded-2xl border border-foreground/10">

                <InfoRow
                  title="Full Name"
                  value={user?.name}
                  icon={
                    <IconUser
                      size={20}
                      className="text-indigo-600"
                    />
                  }
                />

                <Divider />

                <InfoRow
                  title="Mobile Number"
                  value={String(user?.mobile)}
                  icon={
                    <IconPhone
                      size={20}
                      className="text-emerald-600"
                    />
                  }
                />

                <Divider />

                <InfoRow
                  title="Email Address"
                  value={user?.email ?? "Not Available"}
                  icon={
                    <IconMail
                      size={20}
                      className="text-sky-600"
                    />
                  }
                />

                <Divider />

                <InfoRow
                  title="Verification"
                  value={
                    user?.mobile_verified_at
                      ? "Verified"
                      : "Pending"
                  }
                  icon={
                    <IconCircleCheckFilled
                      size={20}
                      className="text-green-600"
                    />
                  }
                />

              </div>
                            {/* Account Details */}

              {/* <div className="mt-8">

                <h2 className="text-xl font-bold">
                  Account Details
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  General information about your account.
                </p>

                <div className="mt-5 grid gap-4 md:grid-cols-2">

                  <StatCard
                    title="User ID"
                    value={`#${user?.id}`}
                    color="indigo"
                  />

                  <StatCard
                    title="Status"
                    value={
                      user?.mobile_verified_at
                        ? "Active"
                        : "Inactive"
                    }
                    color="green"
                  />

                  <StatCard
                    title="Created On"
                    value={new Date(user?.created_at).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                    color="orange"
                  />

                  <StatCard
                    title="Updated On"
                    value={new Date(user?.updated_at).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                    color="purple"
                  />

                </div>

              </div> */}
              </div>

          </motion.div>

        </div>

      </div>

    </div>

  );
}

function Divider() {
  return (
    <div className="mx-6 border-t border-foreground/10" />
  );
}
function InfoRow({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <motion.div
      whileHover={{
        backgroundColor: "rgba(99,102,241,.03)",
      }}
      className="flex items-center justify-between px-6 py-2 transition-colors"
    >
      <div className="flex items-center gap-4">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted">
          {icon}
        </div>

        <div>

          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <p className="mt-1 font-semibold">
            {value}
          </p>

        </div>

      </div>

    </motion.div>
  );
}

function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: "green" | "indigo" | "orange" | "purple";
}) {
  const colors = {
    green: "bg-green-100 text-green-700",
    indigo: "bg-indigo-100 text-indigo-700",
    orange: "bg-orange-100 text-orange-700",
    purple: "bg-purple-100 text-purple-700",
  };

  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: .2,
      }}
      className="rounded-2xl border bg-card p-5 shadow-sm"
    >
      <div
        className={`inline-flex rounded-xl px-3 py-1 text-xs font-semibold ${colors[color]}`}
      >
        {title}
      </div>

      <h3 className="mt-4 text-lg font-bold">
        {value}
      </h3>
    </motion.div>
  );
}