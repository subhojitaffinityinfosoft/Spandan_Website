"use client";

import Image from "next/image";
import HtmlRenderer from "./HtmlRenderer";
import { PageContentArr } from "./PageContentAccordian";

interface ManagementGridProps {
  data: PageContentArr[];
  imagePosition?: "Left" | "Right" | "Toggle";
}

export default function ManagementGrid({
  data,
  imagePosition = "Toggle",
}: ManagementGridProps) {
  const getImagePosition = (index: number) => {
    if (imagePosition === "Left") return "left";
    if (imagePosition === "Right") return "right";

    return index % 2 === 0 ? "left" : "right";
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
      {data.map((item, index) => {
        const position = getImagePosition(index);

        return (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-3xl border border-primary/10 bg-background shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
          >
            {/* Background Accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-primary/[0.06]" />

            {/* Content */}
            <div
              className={`relative flex flex-col lg:flex-row gap-8 lg:gap-12 p-6 md:p-8 lg:p-10 ${
                position === "right" ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image Section */}
              <div className="shrink-0 flex justify-center">
                <div className="relative">
                  {/* Decorative Ring */}
                  <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-br from-primary/20 to-primary/5 blur-sm" />

                  <div
                    className="
                      relative
                      overflow-hidden
                      rounded-[24px]
                      border
                      border-primary/10
                      bg-background
                      shadow-xl

                      w-[180px]
                      h-[220px]

                      sm:w-[220px]
                      sm:h-[270px]

                      lg:w-[240px]
                      lg:h-[300px]
                    "
                  >
                    <Image
                      src={
                        item.imageUrl?.trim()
                          ? item.imageUrl
                          : "/images/dummy-doctor.jpg"
                      }
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="
                        (max-width:640px) 180px,
                        (max-width:1024px) 220px,
                        240px
                      "
                    />
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                {/* Header */}
                <div className="mb-6 text-center lg:text-left">
                  <div className="mb-4 h-1 w-16 rounded-full bg-primary mx-auto lg:mx-0" />

                  <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-4xl">
                    {item.title}
                  </h2>

                  {item.description && (
                    <p className="mt-3 text-base font-medium text-primary/70 sm:text-lg">
                      {item.description}
                    </p>
                  )}
                </div>

                {/* Bio */}
                <div className="prose prose-sm sm:prose-base max-w-none text-primary/90">
                  <HtmlRenderer htmlContent={item.content} />
                </div>

                {/* Footer Accent */}
                <div className="mt-8 flex justify-center lg:justify-start">
                  <div className="h-px w-24 bg-gradient-to-r from-primary/40 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}