"use client";

import Image from "next/image";
import Link from "next/link";
type Props = {
  title: string;
};
export default function ServiceSection({ title }: Props) {
  return (
    <section className="relative mt-[80px] w-full h-[300px] md:h-[350px] overflow-hidden">

      {/* 🔹 Background Image */}
      <Image
        src="/images/doctorteam.png" // replace with your image
        alt="Doctors"
        fill
        priority
        className="object-cover object-right"
      />

      {/* 🔹 Gradient Overlay (LEFT → RIGHT) */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#bee1e6_0%,#bee1e600_100%)]"></div>

      {/* 🔹 Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-6xl mx-auto px-4 w-full">

          <h1 className="text-3xl md:text-4xl font-light text-[#1b2b5a] mb-3">
            {title} Details
          </h1>

          <div className="text-sm font-medium text-[#1b2b5a]/80">
            <Link href={"/home"}>Home</Link> <span className="mx-2">›</span> {title}
          </div>

        </div>
      </div>
    </section>
  );
}