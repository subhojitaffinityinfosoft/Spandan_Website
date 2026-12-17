import PaymentFailed from '@/components/PaymentError';
import PaymentSuccess from '@/components/PaymentSuccess';
import { cookies } from 'next/headers';
import React from 'react';


async function getpayemtCapture(payment_id:string) {

  const cookieStore = await cookies();
  // const cookieHeader = cookieStore.toString();
  const token = cookieStore.get("access_token")?.value;
  // console.log("cookieHeader");
  // console.log(cookieHeader);
  const res = await fetch(`${process.env.EXTERNAL_API_URL_DEDUPLICATE}getpayemtCapture`, {
    method:"POST",
    body:JSON.stringify({razorpay_payment_id:payment_id}),
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  console.log(res);
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

const page = async ({
  params,
}: {
  params: Promise<{ order_id?: string }>
}) => {
  const resolvedParams = await params;
  const payment_id = resolvedParams.order_id || '';

  const md_payment = await getpayemtCapture(payment_id);
  console.log(md_payment)
  return (
    <div>
      {
        md_payment?.data?.appointment_data?.is_payment != 'P' ?  <PaymentFailed data={md_payment?.data}/> :  <PaymentSuccess data={md_payment?.data}/>
      }
     
    </div>
  )
}

export default page