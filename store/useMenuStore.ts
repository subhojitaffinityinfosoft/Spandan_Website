// src/store/useMenuStore.ts
import { create } from "zustand";
import type { MenuListRoot } from "@/types/LandingHeaderMenus";
// import type { UnitMaster } from "../model/unit_master";

interface MenuState {
  corporate_menu: MenuListRoot[];
  setCorporateMenu: (data: MenuListRoot[]) => void;
  clearCorporateMenu: () => void;
  isMenuInPending:boolean,
  setMenuInPendingStatus:(data: boolean) => void;

  md_unit_wise_menu: MenuListRoot[];
  setUnitWiseMenu: (data: MenuListRoot[]) => void;
  isUnitWiseMenuInPending:boolean,
  setUnitWiseMenuInPendingStatus:(data: boolean) => void;

}

export const useMenuStore = create<MenuState>((set) => ({
  corporate_menu: [],
  unit_master:null,
  isMenuInPending:true,
  setCorporateMenu: (data) => set(() => ({ corporate_menu: data })),
  clearCorporateMenu: () => set(() => ({ corporate_menu: [] })),
  setMenuInPendingStatus: (data) => set(() => ({ isMenuInPending: data })),


  md_unit_wise_menu: [],
  setUnitWiseMenu: (data) => set(() => ({ md_unit_wise_menu: data })),
  isUnitWiseMenuInPending:true,
  setUnitWiseMenuInPendingStatus: (data) => set(() => ({ isUnitWiseMenuInPending: data })),

}));