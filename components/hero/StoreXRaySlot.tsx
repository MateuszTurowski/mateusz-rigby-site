"use client";

import dynamic from "next/dynamic";

const StoreXRay = dynamic(() => import("@/components/hero/StoreXRay"), {
  ssr: false,
  loading: () => (
    <div className="w-full" aria-hidden="true">
      <div className="aspect-[4/5] min-[481px]:aspect-[5/4] border border-[#1b1b1b] bg-[#090909]" />
      <div className="mt-3 min-h-[44px]" />
    </div>
  ),
});

export default function StoreXRaySlot() {
  return <StoreXRay />;
}
