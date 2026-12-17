import { create } from "zustand";

type AuthState = {
  access_token: string | null;
  loading: boolean;

  setToken: (token: string | null) => void;
  setLoading: (v: boolean) => void;

  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  access_token: null,
  loading: true,

  setToken: (token) => set({ access_token: token }),
  setLoading: (v) => set({ loading: v }),

  logout: () =>
    set({
      access_token: null,
    }),
}));