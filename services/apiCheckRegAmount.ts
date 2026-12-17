import { apiClient } from "./apiClient";

export const checkRegAmount = async ({
  api_name,
  payload,
}: {
  api_name: string;
  payload: any;
}) => {
  return apiClient(api_name, {
    method: "POST",
    body: JSON.stringify(payload),
  });
};