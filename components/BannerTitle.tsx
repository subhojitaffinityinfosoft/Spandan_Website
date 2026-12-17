"use client"
import { useUnitTypeStore } from '@/store/useUnitTypeStore'
import React from 'react'

const BannerTitle = () => {
    const {particular_unit_master_dtls} = useUnitTypeStore();
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center text-center px-4 -mt-20">
        <h2 className="text-background text-3xl md:text-6xl font-light leading-tight">
            <span className='font-medium'>Welcome To</span><br />
            <span className="font-light">
                {particular_unit_master_dtls?.page_title}
            </span>
        </h2>  
    </div>
  )
}

export default BannerTitle