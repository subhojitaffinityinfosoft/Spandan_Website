import NoDataFound from '@/components/AppNoDataFound';
import EquipmentSection from '@/components/EquipmentSection';
import EquipmentSlider from '@/components/EquipmentSlider';
import { decryptParam } from '@/lib/routeCrypto';
import { notFound } from 'next/navigation';
import { getPublicJson } from '@/lib/serverFetch';
// import ScanInfoStrip from '@/components/ScanInfoStrip';

// 1. Fetch Specific Equipment
async function getEquipmentByEquipmentId(eq_id: number) {
  const res = await fetch(
    `${process.env.API_URL}equipmentById/${eq_id}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch equipment");
  }
  return res.json();
}

// 2. Fetch all equipment for the slider at the bottom
async function getUnitWiseEquipmentByUnitId(unit_id: number) {
    return getPublicJson<any>(`${process.env.API_URL}unitWiseEquipment`, { data: [] }, {
      method:"POST",
      body:JSON.stringify({ unit_id: unit_id })
    });
}

const EquipmentPage = async ({
  params
}: {
  params: Promise<{ eq_dtls?: string[], unit_id: string, unit_name: string }>
}) =>{
  const resolvedParams = await params;
  const segments = resolvedParams.eq_dtls || [];
  
  // Decrypt IDs
  const decrypted_eq_id = decryptParam(segments[1]);
  const decrypted_unit_id = decryptParam(resolvedParams?.unit_id);
  
  if (!decrypted_eq_id || !decrypted_unit_id) {
    notFound();
  }

  // Fetch Data
  const eq_dtls = await getEquipmentByEquipmentId(Number(decrypted_eq_id));
  const all_unit_equipment = await getUnitWiseEquipmentByUnitId(Number(decrypted_unit_id));

  return (
    <>
   
      {eq_dtls?.data ? <EquipmentSection equipment={eq_dtls.data} /> : <NoDataFound/>}
      {/* Bottom Slider for other Equipment */}
      <EquipmentSlider
        data={all_unit_equipment?.data || []}
        unitName={resolvedParams?.unit_name} 
        unitId={resolvedParams?.unit_id} 
      />
    </>
  )
}

export default EquipmentPage;