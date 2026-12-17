
import { apiClient } from "./apiClient";

export const getMenus = async (api_name:string) => {
  return apiClient(api_name);
};