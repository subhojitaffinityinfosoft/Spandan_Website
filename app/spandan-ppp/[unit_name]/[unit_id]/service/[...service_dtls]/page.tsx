import { notFound } from 'next/navigation';
import { decryptParam } from '@/lib/routeCrypto';
import { getPublicJson } from '@/lib/serverFetch';
import NoDataFound from '@/components/AppNoDataFound';
import ServiceSectionFull from '@/components/ServiceSectionFull'; // ✅ New Component
import ServiceEquipmentList from '@/components/ServiceEquipmentList';
import DoctorSlider from '@/components/DoctorSlider';

// Data fetching functions...
async function getServiceById(service_id: number) {
  const res = await fetch(`${process.env.API_URL}serviceById/${service_id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

async function getUnitWiseServiceEquipment(unit_id: number, service_id: number) {
  return getPublicJson<any>(`${process.env.API_URL}unitWiseServiceEquipment`, { data: [] }, {
    method: "POST",
    body: JSON.stringify({ unit_id, service_id })
  });
}

async function getUnitWiseServiceDoctor(unit_id: number, service_id: number) {
  return getPublicJson<any>(`${process.env.API_URL}unitWiseServiceDoctor`, { data: [] }, {
    method: "POST",
    body: JSON.stringify({ unit_id, service_id })
  });
}

const ServicePage = async ({
  params
}: {
  params: Promise<{ service_dtls?: string[], unit_id: string, unit_name: string }>
}) => {
  const resolvedParams = await params;
  const segments = resolvedParams.service_dtls || [];
  
  const decrypted_service_id = decryptParam(segments[1]);
  const decrypted_unit_id = decryptParam(resolvedParams?.unit_id);
  
  if (!decrypted_service_id || !decrypted_unit_id) {
    notFound();
  }

  const unitIdNum = Number(decrypted_unit_id);
  const serviceIdNum = Number(decrypted_service_id);

  const [service_dtls, service_equipment, service_doctors] = await Promise.all([
    getServiceById(serviceIdNum),
    getUnitWiseServiceEquipment(unitIdNum, serviceIdNum),
    getUnitWiseServiceDoctor(unitIdNum, serviceIdNum),
  ]);

  return (
    <>

      {/* 1. New Professional Hero & Overview Section */}
      {service_dtls?.data ? (
        <ServiceSectionFull 
          service={service_dtls.data} 
          unitName={resolvedParams?.unit_name} 
        />
      ) : (
        <NoDataFound />
      )}



      {/* 2. Equipment Section */}
      <ServiceEquipmentList 
        data={service_equipment?.data || []} 
        unitName={resolvedParams?.unit_name} 
        unitId={resolvedParams?.unit_id} 
      />

      {/* 3. Doctors Slider Section */}
      {service_doctors?.data && service_doctors.data.length > 0 && (

            
            <DoctorSlider data={service_doctors.data} />
    
      )}
    </>
  );
}

export default ServicePage;