"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppLoader from "@/components/AppLoader";
export default function Page() {
  const [fadeOut, setFadeOut] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const router = useRouter();

  useEffect(() => {
  // router.prefetch("/home"); // 🔥 preload page + data

  const timer = setTimeout(() => {
    setFadeOut(true);

    setTimeout(() => {
      setShowSplash(false);
      router.replace("/home"); // better than push
    }, 500);
  }, 3000);

  return () => clearTimeout(timer);
}, [router]);

  return (
    <>
      {/* ✅ Splash Screen Overlay */}
      {showSplash && (
        <AppLoader/>
      )}
    </>
  );
}