import { cache, Suspense } from "react";
import CarryBeyondBounderiousSection from "@/components/CarryBeyondBounderiousSection";
// import UnitDetailsCard from "@/components/UnitDetails";
import BlogSlider from "@/components/BlogSlider";
import SearchWithMenus from "@/components/SearchWithMenus";
import { getPublicJson } from "@/lib/serverFetch";
import UnitTypeCard from "@/components/UnitTypeCard";
import { getDashboardBlogDataFromJson } from "@/lib/dashboardBlog";
import { getTrustDataFromJson } from "@/lib/trustData";
import TrustElements from "@/components/TrustElements";

// ✅ SHARED API (CACHED)
// const getUnitType = cache(async () => {
//   return getPublicJson<any>(`${process.env.API_URL}unitType`, { data: { unit_type: [] } });
// });

// const getDashboardBlogs = async () => {
//   return getPublicJson<any>(`${process.env.EXTERNAL_API_URL}dashboardBlog`, { data: [] });
// };




// ✅ PAGE COMPONENT
const Page = async () => {
  // 🔥 SAME FUNCTION → no extra API call
  // const unitType_details = await getUnitType();
  // const dashboardBlog = await getDashboardBlogs();
  const trustResponse = await getTrustDataFromJson();
 const dashboardBlog = await getDashboardBlogDataFromJson();
  console.log("dashboardBlogFromJson")
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="relative min-h-screen w-full overflow-hidden after:content-[''] 
        after:absolute after:inset-0 after:-z-10 after:opacity-90 
        after:bg-[linear-gradient(180deg,_#000c,_transparent_20%,_transparent_50%,#029be55c)]"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        >
          <source src="/video/MEDINIPUR_4K.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[#00000057] -z-10" />
        
        <SearchWithMenus />
      </section>

      <section className="pt-[60px] pb-[31px] bg-[#f2f4f7] block relative">
        <div
          className="absolute top-0 left-0 right-0 h-[580px] 
          bg-[url('/images/team-three-shape.png')] 
          bg-center bg-no-repeat bg-cover 
          opacity-50 mix-blend-multiply pointer-events-none"
        />
        {/* <Suspense fallback={<div>Loading ...</div>}>
          <CarryBeyondBounderiousSection />
        </Suspense> */}
        <Suspense fallback={<div>Loading ...</div>}>
          <TrustElements data={trustResponse?.data || []} />
        </Suspense>

        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-10 max-w-7xl mx-auto z-20">
          {(unitType_details?.data?.unit_type || []).map((item: any) => (
            <UnitDetailsCard key={item.id} item={item} />
          ))}
        </div> */}
        <UnitTypeCard/>
      </section>

      <section className="py-16 bg-background">
        <h3 className="text-6xl font-medium text-center mb-10">
          Explore Our Blogs
        </h3>
        <Suspense fallback={<div>Loading Blogs...</div>}>
          <BlogSlider blogs={dashboardBlog?.data || []} />
        </Suspense>   
      </section> 
    </>
  );
};

export default Page;
