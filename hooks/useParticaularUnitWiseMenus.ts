'use client'

import { useQuery } from "@tanstack/react-query";
import { getMenus } from "@/services/menuService";
import { useEffect } from "react";
import { useMenuStore } from "@/store/useMenuStore";

export const useUnitWiseMenus = ({unit_id}:{unit_id:number}) => {
  const { setUnitWiseMenu,md_unit_wise_menu } = useMenuStore()
  const query = useQuery({
    queryKey: ["unit_wise_menu"],
    queryFn: () => getMenus(`/api/unitWiseMenu?unit_id=${unit_id}`),
    staleTime: 1000 * 60 * 5,
    enabled: !md_unit_wise_menu || md_unit_wise_menu.length === 0,
  });

  useEffect(() => {
    if (query.data?.suc == 1) {
      setUnitWiseMenu(query.data?.data)
    }
  }, [query.data]);

  return query;

};