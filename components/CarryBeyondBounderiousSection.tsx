'use client'
import { useUnitTypeStore } from '@/store/useUnitTypeStore';
import ReadMoreCollapse from './ReadMoreText';

const CarryBeyondBounderiousSection = () => {

  const unit_master_details = useUnitTypeStore((state) => state.unit_master);
  return (
    <>

      {unit_master_details && (

        <div className="text-center max-w-7xl mx-auto z-20 relative ">

          {unit_master_details?.homecontain?.title && (
            <h3 className="text-5xl font-medium mb-4">
              {unit_master_details?.homecontain?.title}
            </h3>
          )}

          {unit_master_details?.homecontain?.description && (
            <ReadMoreCollapse
              id="aboutCollapse"
              content={unit_master_details?.homecontain?.description}
            />
          )}

        </div>

      )}
      </>

  )
}

export default CarryBeyondBounderiousSection