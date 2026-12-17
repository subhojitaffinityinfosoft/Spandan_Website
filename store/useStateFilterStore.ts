// // store/useStateFilterStore.ts
// import { create } from "zustand";

// type StateFilterStore = {
//   activeStateName: string;
//   setActiveStateName: (stateName: string) => void;

//   stateList: string[];
//   setStateList: (list: string[]) => void;
// };

// export const useStateFilterStore = create<StateFilterStore>()((set, get) => ({
//   activeStateName: "All",
//   setActiveStateName: (stateName) => set({ activeStateName: stateName }),

//   stateList: [],
//   setStateList: (list) => {
//     // skip the update if nothing changed (avoids needless re-renders)
//     const current = get().stateList;
//     if (current.length === list.length && current.every((s, i) => s === list[i])) return;
//     set({ stateList: list });
//   },
// }));


import { create } from "zustand";

export type StateItem = { state_id: number; state_name: string };

type StateFilterStore = {
  activeStateName: string;
  stateIds: number[];
  setActiveStateName: (stateName: string) => void;

  stateList: StateItem[];
  setStateList: (list: StateItem[]) => void;
};

export const useStateFilterStore = create<StateFilterStore>()((set, get) => ({
  activeStateName: "All",
  stateIds: [],

  setActiveStateName: (stateName) => {
    const { stateList } = get();
    let newIds: number[] = [];

    if (stateName === "All") {
      // If "All", grab every state_id from the current list
      newIds = stateList.map((s) => s.state_id);
    } else {
      // If single, find that specific state's id
      const found = stateList.find((s) => s.state_name === stateName);
      if (found) newIds = [found.state_id];
    }

    set({ activeStateName: stateName, stateIds: newIds });
  },

  stateList: [],
  setStateList: (list) => {
    const current = get().stateList;
    // Skip if nothing changed
    if (current.length === list.length && current.every((s, i) => s.state_id === list[i].state_id)) return;
    
    // Automatically populate stateIds if "All" is active when data loads
    const isAll = get().activeStateName === "All";
    const initialIds = isAll ? list.map(s => s.state_id) : get().stateIds;

    set({ stateList: list, stateIds: initialIds });
  },
}));