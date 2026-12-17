"use client";

// import { useUnitWiseMenus } from "@/hooks/useParticaularUnitWiseMenus";

// export default function UnitWiseMenuLoader({unit_id}:{unit_id:number}) {
//   useUnitWiseMenus({unit_id});
//   return null;
// }
import { useEffect } from "react";
import { useMenuStore } from "@/store/useMenuStore";
import { useUnitTypeStore } from "@/store/useUnitTypeStore";

export default function UnitWiseMenuLoader({
    initialMenu,
    unit_details
}: {
    initialMenu: any[];
    unit_details: any
}) {
    const { setUnitWiseMenu } = useMenuStore()
    const { setParticularUnitMasterDtls,setUnitWiseDeprtament } = useUnitTypeStore()

    useEffect(() => {
        setUnitWiseMenu(initialMenu);
        setParticularUnitMasterDtls(unit_details?.unit_details || null);
        setUnitWiseDeprtament(unit_details?.all_department || [])
    }, []);

    return null;
}