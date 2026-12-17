'use client'

import { useQuery } from "@tanstack/react-query";
import { getMenus } from "@/services/menuService";
import { useEffect } from "react";
import { useMenuStore } from "@/store/useMenuStore";

export const useDashboardMenus = () => {
  const { setCorporateMenu,corporate_menu } = useMenuStore()
  const query = useQuery({
    queryKey: ["dashboardMenu"],
    queryFn: () => getMenus("/api/dashboardMenu"),
    staleTime: 1000 * 60 * 5,
    enabled: !corporate_menu || corporate_menu.length === 0,
  });

  useEffect(() => {
    if (query.data?.suc == 1) {
      setCorporateMenu(query.data?.data)
    }
  }, [query.data]);

  return query;

};