import Image from "next/image";

type EquipmentProps = {
  equipment: {
    id: number;
    name: string;
    title: string | null;
    desc: string | null;
    file_path: string;
    banner_file_path: string;
  }
};

export default function EquipmentSection({
  equipment,
}: EquipmentProps) {
  const imageUrl = equipment.banner_file_path || equipment.file_path || "/images/logo.png";

  return (
    <section
      className="relative overflow-hidden bg-[#f7f7f7] py-16 md:py-24"
      aria-labelledby="equipment-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <h1
            id="equipment-heading"
            className="text-4xl font-bold tracking-tight text-[#0c2c68] sm:text-5xl lg:text-6xl"
          >
            {equipment.name}
          </h1>

          {equipment.title && (
            <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
              {equipment.title}
            </p>
          )}
        </div>

        {/* Grid Layout */}
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="order-2 lg:order-1 flex flex-col justify-center">
            <div className="space-y-6">
              <div
                className="prose prose-lg max-w-none text-gray-700 prose-p:leading-8"
                dangerouslySetInnerHTML={{
                  __html: equipment.desc || "<p>Equipment details will be updated soon.</p>",
                }}
              />
            </div>
          </div>

          {/* Right Image Card */}
          <div className="order-1 lg:order-2 h-full">
            <div className="group relative h-full w-full min-h-[300px] lg:min-h-[400px] overflow-hidden rounded-3xl bg-white shadow-2xl">
              <Image
                src={imageUrl}
                alt={equipment.name}
                fill
                priority={false}
                loading="lazy"
                unoptimized={true} // Prevents Azure 403 errors
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}