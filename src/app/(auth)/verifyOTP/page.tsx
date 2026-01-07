"use client";

import dynamic from "next/dynamic";

// ✅ Dynamically import the OTP component with SSR disabled
// This ensures localStorage is never accessed during server-side rendering
const VerifyOTPClient = dynamic(() => import("./VerifyOTPClient"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#0197B2] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  ),
});

export default function VerifyOTP() {
  return <VerifyOTPClient />;
}
