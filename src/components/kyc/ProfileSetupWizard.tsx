"use client";

import React, { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";

const LazyKYC = lazy(() => import("./KYC"));


const HagullComingSoon = () => {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center min-h-screen">
          {/* ✅ Spinner icon */}
          <Loader2 className="w-12 h-12 text-gray-500 animate-spin" />
        </div>
      }
    >
      <LazyKYC />
    </Suspense>
  );
};

export default HagullComingSoon;
