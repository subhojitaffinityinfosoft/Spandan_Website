import HospitalSection from '@/components/HospitalSection';
import SearchBar from '@/components/SearchBar';
import { decryptParam } from '@/lib/routeCrypto';
import { getPublicJson } from '@/lib/serverFetch';
import Image from 'next/image'
import Link from 'next/link'

async function getParticularUnitDtls(unit_id: string) {
  console.log(unit_id)
  const res = await  getPublicJson<Record<string, any[]>>(`${process.env.API_URL}unit?unit_type_id=${unit_id}`, {});
  return res;

}
const page = async ({
  params,
}: {
  params: Promise<{ category_dtls?: string[] }>
}) => {
  const resolvedParams = await params;
  const segments = resolvedParams.category_dtls || [];
 
  const cat_id = decryptParam(segments[1]);
  const unit_dtls = await getParticularUnitDtls(cat_id || '');
  console.log(unit_dtls)
  return (
    <>
      <section className="relative mt-[80px] w-full h-[320px] md:h-[380px] lg:h-[420px] flex items-center justify-center text-center overflow-hidden">

        <Image
          src="/images/slider-2-1.jpg"
          alt="Spandan Hospitals Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#0b4a6f]/70"></div>
        <div className="relative z-10 px-4">

          <h1 className="text-background text-3xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            Welcome To <br />
            <span className="font-medium">{segments?.length > 0 ? segments[0]?.trim()?.replace('-', ' ') : ''}</span>
          </h1>
          <div className="mt-6 flex justify-center">
            <div className="bg-background text-forground/70 px-6 py-2 rounded-full text-sm md:text-base shadow-md flex items-center gap-2">

              <Link href={`/category/${segments[0]}/${segments[1]}`} className="hover:text-primary transition">
                Category
              </Link>

              <span className="text-foreground/40">/</span>

              <span className="text-primary font-medium">
                {segments?.length > 0 ? segments[0]?.trim()?.replace('-', ' ') : ''}
              </span>

            </div>
          </div>
        </div>
      </section>
      <SearchBar/>
      {unit_dtls && <HospitalSection data={unit_dtls ? (unit_dtls as any)?.data : null} />}
    </>
  )
}

export default page
