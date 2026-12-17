// "use client";

// import { IconSearch, IconFilter } from "@tabler/icons-react";

// export default function DoctorFilters() {
//   return (
//     <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">

//       {/* Search */}
//       <div className="relative w-full md:w-[420px]">
//         <input
//           type="text"
//           placeholder="Search for Doctors, Specialities and Health checkups."
//           className="w-full bg-[#eef1f6] rounded-lg px-5 py-3 pr-10 outline-none"
//         />

//         <IconSearch
//           size={18}
//           className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
//         />
//       </div>

//       {/* Filters */}
//       <div className="flex gap-4">

//         <button className="flex items-center gap-2 bg-[#eef1f6] px-4 py-3 rounded-lg">
//           Filter By Hospitals
//           <IconFilter size={18} />
//         </button>

//         <button className="flex items-center gap-2 bg-[#eef1f6] px-4 py-3 rounded-lg">
//           Filter By Specialists
//           <IconFilter size={18} />
//         </button>

//       </div>

//     </div>
//   );
// }
"use client";

import {
  IconSearch,
} from "@tabler/icons-react";

import CustomDropdown from "./CustomDropdown";

type Props = {
  search: string;
  setSearch: (value: string) => void;

  hospitals: string[];
  specialities: string[];

  selectedHospital: string;
  setSelectedHospital: (value: string) => void;

  selectedSpeciality: string;
  setSelectedSpeciality: (
    value: string
  ) => void;
};

export default function DoctorFilters({
  search,
  setSearch,

  hospitals,
  specialities,

  selectedHospital,
  setSelectedHospital,

  selectedSpeciality,
  setSelectedSpeciality,
}: Props) {
  return (
    <div className="flex flex-col xl:flex-row gap-5 mb-12">

      {/* Search */}
      <div className="relative flex-1 group">

        {/* Glow */}
        <div
          className="
            absolute
            inset-0
            rounded-3xl
            bg-gradient-to-r
            from-primary/20
            to-primary/20
            blur-xl
            opacity-0
            group-focus-within:opacity-100
            transition-all
            duration-300
          "
        />

        {/* Input Wrapper */}
        <div
          className="
            relative
            h-[64px]
            rounded-3xl
            border
            border-gray-200
            bg-background/90
            backdrop-blur-xl
            shadow-sm
            transition-all
            duration-300
            group-focus-within:border-primary
            group-focus-within:ring-4
            group-focus-within:ring-primary/10
            hover:shadow-md
          "
        >
          {/* Search Icon */}
          <div
            className="
              absolute
              left-5
              top-1/2
              -translate-y-1/2
              flex
              items-center
              justify-center
              w-10
              h-10
              rounded-2xl
              bg-gradient-to-br
              from-primary
              to-cyan-500
              text-background
              shadow-lg
            "
          >
            <IconSearch size={18} />
          </div>

          {/* Input */}
          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search doctors..."
            className="
              w-full
              h-full
              bg-transparent
              pl-20
              pr-6
              text-[15px]
              font-medium
              text-gray-800
              placeholder:text-gray-400
              outline-none
            "
          />

          {/* Floating Label */}
          <div
            className="
              absolute
              top-2
              left-20
              text-[11px]
              font-medium
              uppercase
              tracking-wider
              text-gray-400
            "
          >
            Doctor Search
          </div>
        </div>
      </div>

      {/* Dropdowns */}
      <div className="flex flex-col sm:flex-row gap-4">

        <CustomDropdown
          label="Hospitals"
          placeholder="Select Hospital"
          options={hospitals}
          value={selectedHospital}
          onChange={setSelectedHospital}
        />

        <CustomDropdown
          label="Specialities"
          placeholder="Select Speciality"
          options={specialities}
          value={selectedSpeciality}
          onChange={setSelectedSpeciality}
        />

      </div>

    </div>
  );
}