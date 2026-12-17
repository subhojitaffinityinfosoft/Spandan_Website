import { useQuery } from "@tanstack/react-query";
import { getUnits } from "@/services/unitService";

export const useUnits = (queryKey:string) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: getUnits,
  });
};