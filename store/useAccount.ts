import { Account } from "@/types/account";
import { create } from "zustand";

type AccountState = {
  account_dtls: Account | null;
  setAccountDtls: (account_dtls: Account | null) => void;
};

export const useAccountStore = create<AccountState>((set) => ({
  account_dtls: null,
  setAccountDtls: (details) => set({ account_dtls: details }),

}));