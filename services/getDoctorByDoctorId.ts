import { apiClient } from "./apiClient";

export const getDoctorByDoctorId = async ({
  api_name,
}: {
  api_name: string;
}) => {


  return apiClient(
    `${api_name}`,
    {
      method: "GET",
    }
  );
};