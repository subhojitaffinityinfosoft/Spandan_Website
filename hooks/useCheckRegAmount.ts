import { useMutation } from "@tanstack/react-query";
import { checkRegAmount } from "@/services/apiCheckRegAmount";

export const useCheckRegAmount = () => {
  return useMutation({
    mutationFn: checkRegAmount,
  });
};