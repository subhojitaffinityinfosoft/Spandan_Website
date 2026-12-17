"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconSearchOff } from "@tabler/icons-react";

export default function NoDataFound() {
  const router = useRouter();

  return (
    <section className="flex min-h-[550px] items-center justify-center px-4">
      <div className="max-w-lg text-center">
        {/* Icon */}
        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-primary/5">
          <IconSearchOff
            size={56}
            stroke={1.5}
            className="text-primary"
          />
        </div>

        {/* Title */}
        <h1 className="mt-8 text-4xl font-bold text-primary">
          No Records Available
        </h1>

        {/* Description */}
        <p className="mt-4 text-lg leading-relaxed text-primary/70">
          The information you are looking for is currently unavailable.
          Please check back later or browse our other healthcare services.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <button
            onClick={() => router.back()}
            className="rounded-xl bg-primary px-6 py-3 font-medium text-white shadow-lg transition-all duration-300 hover:scale-105"
          >
            Go Back
          </button>

          <Link
            href="/"
            className="rounded-xl border border-primary/20 px-6 py-3 font-medium text-primary transition-all duration-300 hover:bg-primary/5"
          >
            Home Page
          </Link>
        </div>
      </div>
    </section>
  );
}