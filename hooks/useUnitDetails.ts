'use client'

import { useQuery } from "@tanstack/react-query";
import { getMenus } from "@/services/menuService";
import { useEffect } from "react";
import { useUnitTypeStore } from "@/store/useUnitTypeStore";

export const useUnitDetails = () => {
    const setUnitAccordianData = useUnitTypeStore((state) => state.setUnitType);
    const setLoadingStatusOfUnitType = useUnitTypeStore((state) => state.setUnitTypeLoadingStatus);
    const setUnitMasterDetails = useUnitTypeStore((state) => state.setUnitMaster);
     const unit_master_details = useUnitTypeStore((state) => state.unit_master);
    const md_unit_type = useUnitTypeStore((state) => state.unit_type);


    const query = useQuery({
        queryKey: ["unit_details"],
        queryFn: () => getMenus("/api/unitType"),
        staleTime: 1000 * 60 * 5,
        enabled: !unit_master_details || md_unit_type?.length == 0,
    });

  useEffect(() => {
    if (query.data?.suc == 1) {  
        setUnitAccordianData(query?.data?.data?.unit_type || []);
        setUnitMasterDetails(query?.data?.data?.unit_master);
    }
  }, [query.data]);

  return query;

};