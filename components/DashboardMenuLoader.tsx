// "use client";

// import { useDashboardMenus } from "@/hooks/useDashboardMenus";

// export default function DashboardMenuLoader() {
//   useDashboardMenus();
//   return null;
// }

"use client";

import { useEffect } from "react";
import { useMenuStore } from "@/store/useMenuStore";

export default function DashboardMenuLoader({
    initialMenu,
}: {
    initialMenu: any[];
}) {
    const { corporate_menu, setCorporateMenu } = useMenuStore();

    useEffect(() => {
        if (
            corporate_menu.length === 0 &&
            initialMenu.length > 0
        ) {
            setCorporateMenu(initialMenu);
        }
    }, []);

    return null;
}