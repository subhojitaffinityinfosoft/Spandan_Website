"use client";

import { useMemo, useState } from "react";

import DoctorCard from "./DoctorCard";
import DoctorFilters from "./DoctorFilters";
import { IconSearchOff } from "@tabler/icons-react";

export default function DoctorsContainer({
  doctors = [],
}: {
  doctors: any[];
}) {
  const [search, setSearch] = useState("");

  const [selectedHospital, setSelectedHospital] =
    useState("");

  const [selectedSpeciality, setSelectedSpeciality] =
    useState("");

  // Unique hospitals
  const hospitals = useMemo(() => {
    return [...new Set(doctors.map((d) => d.unit_name))];
  }, [doctors]);

  // Unique specialities
  const specialities = useMemo(() => {
    return [
      ...new Set(
        doctors.map((d) => d.department_name)
      ),
    ];
  }, [doctors]);

  // Filtered doctors
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.doctor_name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        doctor.department_name
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesHospital =
        !selectedHospital ||
        doctor.unit_name === selectedHospital;

      const matchesSpeciality =
        !selectedSpeciality ||
        doctor.department_name ===
          selectedSpeciality;

      return (
        matchesSearch &&
        matchesHospital &&
        matchesSpeciality
      );
    });
  }, [
    doctors,
    search,
    selectedHospital,
    selectedSpeciality,
  ]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <DoctorFilters
        search={search}
        setSearch={setSearch}
        hospitals={hospitals}
        specialities={specialities}
        selectedHospital={selectedHospital}
        setSelectedHospital={setSelectedHospital}
        selectedSpeciality={selectedSpeciality}
        setSelectedSpeciality={
          setSelectedSpeciality
        }
      />

      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredDoctors.map((doctor: any) => (
          <DoctorCard
            key={doctor.doctor_id}
            doctor={doctor}
          />
        ))}
      </div> */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor: any) => (
            <DoctorCard
              key={doctor.doctor_id}
              doctor={doctor}
            />
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <IconSearchOff className="w-16 h-16 text-gray-400 mb-4" />

            <p className="text-lg font-medium text-gray-600">
              No doctors found
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Try adjusting your search or filters to find available doctors.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
