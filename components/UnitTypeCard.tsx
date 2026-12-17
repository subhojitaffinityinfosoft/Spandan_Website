'use client'
import { useUnitTypeStore } from '@/store/useUnitTypeStore';
import React from 'react'
import UnitDetailsCard from './UnitDetails';
import { useStateFilterStore } from '@/store/useStateFilterStore';

const UnitTypeCard = () => {
  const { unit_type } = useUnitTypeStore();
  const activeStateName = useStateFilterStore((s) => s.activeStateName);
  const stateIds = useStateFilterStore((s) => s.stateIds); // ✅ Get the dynamic IDs array

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-10 max-w-7xl mx-auto z-20">
      {(unit_type || []).map((item: any) => {
        
        // ✅ Check if ANY unit inside this category has a state_id that is included in our stateIds array
        // (We keep `activeStateName === "All"` as a safe fallback just in case the API hasn't populated the array yet)
        const isAvailable = activeStateName === "All" || 
          (item.units && item.units.some((unit: any) => stateIds.includes(unit.state_id)));
        
        return (
          <UnitDetailsCard 
            key={item.id} 
            item={item} 
            isAvailable={isAvailable} 
            activeStateName={activeStateName}
          />
        )
      })}
    </div>
  )
}

export default UnitTypeCard;