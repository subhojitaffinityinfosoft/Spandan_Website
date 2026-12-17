import { apiClient } from "./apiClient";

export const getUnits = async () => {
  return apiClient("/api/units");
};