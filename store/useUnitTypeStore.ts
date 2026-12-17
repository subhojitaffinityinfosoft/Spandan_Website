// src/store/useUnitTypeStore.ts
import { create } from "zustand";
import type { UnitType } from "@/types/unitType";
import type { UnitMaster } from "@/types/unit_master";
import { AllDepartment } from "@/types/unitDetails";

interface unitTypeState {
  unit_type: UnitType[],
  setUnitType: (data: UnitType[]) => void,
  clearUnitTypes: () => void,
    clearUnitMaster: () => void;
  unit_master:UnitMaster | null,
  setUnitMaster: (data: UnitMaster) => void,
  is_unitTypeIsInPending:boolean,
  setUnitTypeLoadingStatus: (data: boolean) => void;

  particular_unit_master_dtls:UnitMaster | null,
  setParticularUnitMasterDtls: (data: UnitMaster) => void,

  unit_wise_department:AllDepartment[] | [],
  setUnitWiseDeprtament: (data: AllDepartment[]) => void,
}

export const useUnitTypeStore = create<unitTypeState>((set) => ({
  unit_type: [],
  unit_master:null,
  particular_unit_master_dtls:null,
  unit_wise_department:[],
  is_unitTypeIsInPending:true,
  setUnitType: (data) => set(() => ({ unit_type: data })),
  clearUnitTypes: () => set(() => ({ unit_type: [] })),
  clearUnitMaster: () => set(() => ({ unit_master: null })),
  setUnitMaster: (data) => set(() => ({ unit_master: data })),
  setUnitTypeLoadingStatus: (data) => set(() => ({ is_unitTypeIsInPending: data })),
  setParticularUnitMasterDtls:(data) => set(() => ({ particular_unit_master_dtls: data })),
  setUnitWiseDeprtament:(data) => set(()=> ({ unit_wise_department: data }))
}));