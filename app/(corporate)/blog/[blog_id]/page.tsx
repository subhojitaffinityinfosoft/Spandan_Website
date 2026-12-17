import BlogSection from '@/components/BlogSection';
import { getDashboardBlogDataFromJson } from '@/lib/dashboardBlog';
import { decryptParam } from '@/lib/routeCrypto';
import { getPublicJson } from '@/lib/serverFetch';
import { notFound } from 'next/navigation';
import React from 'react'

async function getBlogByBlogId(blog_id:string) {
  console.log("blog_id")
  console.log(blog_id)
  // const res:any =  getPublicJson<any>(`${process.env.API_URL}dashboardBlog`, null);
  const res:any = await getDashboardBlogDataFromJson();
  const blog_dtls = res?.data?.find(
        (el: any) => el.id === Number(blog_id)
      );
  
  return blog_dtls    

}

const page  = async ({
  params,
}: {
  params: Promise<{ blog_id?: string }>
}) => {

  const resolvedParams = await params;
  const blog_id = resolvedParams.blog_id || '';
   const dcrypt_blog_id = decryptParam(blog_id);
   if (!dcrypt_blog_id) {
    notFound();
   }

   const blog_dtls = await getBlogByBlogId(dcrypt_blog_id);
  return (
    <BlogSection blog={blog_dtls}/>
  )
}

export default page
