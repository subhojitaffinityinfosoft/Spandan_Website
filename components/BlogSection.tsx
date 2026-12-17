// app/components/DepartmentSection.tsx

import { Blog } from "@/types/blog";
import { AllDepartment } from "@/types/unitDetails";
import Image from "next/image";

type BlogProps = {
  blog: Blog
};

export default function BlogSection({
  blog,
}: BlogProps) {
  return (
    <section
      className="relative overflow-hidden bg-[#f7f7f7] py-16 md:py-24"
      aria-labelledby="blog-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <h1
            id="blog-heading"
            className="text-4xl font-bold tracking-tight text-[#0c2c68] sm:text-5xl lg:text-6xl"
          >
            {blog.title} 
          </h1>

          {/* <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
            {blog.}
          </p> */}
        </div>

        {/* Grid Layout */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="space-y-6">
              <div
                className="prose prose-lg max-w-none text-gray-700 prose-p:leading-8"
                dangerouslySetInnerHTML={{
                  __html: blog.details,
                }}
              />
            </div>

            {/* Optional CTA */}
            {/* <div className="mt-8">
              <button className="rounded-xl bg-[#0c2c68] px-6 py-3 text-sm font-semibold text-background shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-[#143d8d]">
                Book Appointment
              </button>
            </div> */}
          </div>

          {/* Right Image Card */}
          <div className="order-1 lg:order-2">
            <div className="group relative overflow-hidden rounded-3xl bg-background shadow-2xl">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={`${blog.fileUrl}`}
                  alt={`${blog.title} Blog at Spandan Hospital Kolkata`}
                  fill
                  priority={false}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent" />

              {/* Badge */}
              <div className="absolute bottom-5 left-5 rounded-xl bg-background/90 px-4 py-2 backdrop-blur-md">
                <p className="text-sm font-semibold text-[#0c2c68]">
                  Spandan Hospital - Kolkata
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}