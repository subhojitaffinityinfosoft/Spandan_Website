import { cache } from "react";
import { getPublicJson } from "./serverFetch";

export const getGlobalSeoData = async () => {
  return getPublicJson<any>(`${process.env.EXTERNAL_API_URL}unitType`, null);
};


export const getSubmenu = async (sub_menu_id: string) => {
  return getPublicJson<any>(`${process.env.API_URL}submenu`, null, {
    method: "POST",
    body: JSON.stringify({ id: sub_menu_id }),
  });
};

export const getUnitDetailsByUnitId =async (unit_id: string) => {
    return getPublicJson<any>(`${process.env.API_URL}unitDetails`, null, {
      method:"POST",
      body:JSON.stringify({
        unit_id:unit_id
      })
    });
};


export const getUnitType = async () => {
  return getPublicJson<any>(
    `${process.env.EXTERNAL_API_URL}unitType`,
    { data: { unit_type: [] } }
  );
};
