"use client";

import React, { useState, useEffect } from "react";
import { ChevronRight, CheckCircle2, ExternalLink, AlertCircle } from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { toast } from "react-toastify";
import { getDashboardRoute } from "@/lib/auth/dashboardRoutes";
import { UserRole } from "@/lib/auth/roles";

// Define Dojah type on window
declare global {
  interface Window {
    Connect?: any;
  }
}

const KYC = () => {
  const [sdkReady, setSdkReady] = useState(false);
  const [widgetError, setWidgetError] = useState(false);
  const router = useRouter();
  const { user, role, setUser } = useUserStore();

  const widgetId = process.env.NEXT_PUBLIC_DOJAH_WIDGET_ID;

  const handleSkipKYC = () => {
    if (!user && !role) {
      toast.error("User session not found. Please log in.");
      router.push("/login");
      return;
    }
    const userRole = (role || user?.user_type) as UserRole;
    const targetRoute = getDashboardRoute(userRole);
    router.replace(targetRoute);
  };

  const updateKYCStatus = () => {
    if (user) {
      const updatedUser = { ...user, identityVerified: true };
      const { accessToken, role } = useUserStore.getState();

      if (accessToken) {
        setUser(updatedUser, accessToken, role);

        try {
          const { setAuthCookies } = require("@/lib/auth/cookies");
          setAuthCookies(accessToken, role || "", true);
        } catch (e) {
          console.error("Failed to update cookies", e);
        }
      }
    }
  };

  const handleDojahSuccess = (response: any) => {
    console.log("Dojah Success:", response);
    toast.success("Identity verification successful!");
    updateKYCStatus();
    handleSkipKYC();
  };

  const handleDojahError = (error: any) => {
    console.error("Dojah Error:", error);
    setWidgetError(true);
    toast.error("Verification system encountered an error. Please use the alternative link.");
  };

  const handleDojahClose = () => {
    console.log("Dojah Widget Closed");
  };

  const openDojahWidget = () => {
    if (!sdkReady || !window.Connect) {
      toast.error("Verification system is initializing. Please wait a moment.");
      return;
    }

    if (!widgetId) {
      toast.error("Configuration error: Missing Widget ID");
      return;
    }

    // Dojah Connect Widget Configuration
    // Using 'app_id' as primary key as per new docs, but keeping others for compatibility
    const config = {
      app_id: widgetId,
      key: widgetId,
      // widget_id: widgetId, // Removing widget_id to see if it avoids legacy routing issues
      onSuccess: handleDojahSuccess,
      onError: handleDojahError,
      onClose: handleDojahClose,
    };

    try {
      const connect = new window.Connect(config);
      connect.setup();
      connect.open();
    } catch (err) {
      console.error("Failed to initialize Dojah widget", err);
      setWidgetError(true);
      toast.error("Failed to load widget. Please use the alternative link.");
    }
  };

  const openFlowlink = () => {
    if (!widgetId) {
      toast.error("Configuration error: Missing Widget ID");
      return;
    }
    // Use the flowlink URL provided by the user
    const url = `https://identity.dojah.io?widget_id=${widgetId}`;
    window.open(url, "_blank");

    toast.info("Please complete verification in the new tab. Click 'Skip' or refresh when done.");
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* 
          Using the 'widget.js' from widget.dojah.io is the standard for the Connect flow.
      */}
      <Script
        src="https://widget.dojah.io/widget.js"
        strategy="lazyOnload"
        onLoad={() => {
          console.log("✅ Dojah WebSDK loaded");
          setSdkReady(true);
        }}
        onError={() => {
          console.error("❌ Failed to load Dojah SDK");
          setWidgetError(true);
          toast.error("Failed to load verification system.");
        }}
      />

      {/* Header */}
      <div className="fixed top-6 left-0 right-0 flex justify-between items-center px-6 z-50">
        <img src="/logo.png" alt="Hagull Logo" width={120} height={40} className="cursor-pointer" />

        <button
          onClick={handleSkipKYC}
          className={`flex items-center gap-2 px-6 py-3 border rounded-full font-semibold transition-all duration-300 border-[#0197B2] text-[#0197B2] hover:bg-[#0197B2] hover:text-white`}
        >
          Skip for now
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Main */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-4xl mx-auto text-center">

          <div className="space-y-8">
            <h2 className="text-4xl md:text-3xl font-bold text-gray-900 mb-6">
              Verify Your Identity
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Complete your identity verification to unlock full access to Hagull features.
            </p>

            {widgetError && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg max-w-md mx-auto flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm text-left">
                  The verification widget encountered a network error. Please use the <strong>Alternative Link</strong> below to verify your identity.
                </p>
              </div>
            )}

            <div className="flex flex-col items-center gap-6 mt-6">

              <button
                onClick={openDojahWidget}
                disabled={!sdkReady}
                className={`flex items-center justify-center gap-3 px-12 py-4 bg-[#0197B2] text-white font-bold rounded-full hover:bg-[#017a94] transition-all shadow-lg ${!sdkReady ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <CheckCircle2 className="w-5 h-5" />
                {sdkReady ? "Verify with Dojah" : "Loading System..."}
              </button>

              <div className="text-sm text-gray-500 font-medium">OR</div>

              <button
                onClick={openFlowlink}
                className="flex items-center justify-center gap-2 px-8 py-3 bg-white border-2 border-[#0197B2] text-[#0197B2] font-bold rounded-full hover:bg-gray-50 transition-all"
              >
                <ExternalLink className="w-5 h-5" />
                Use Alternative Link (Flowlink)
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default KYC;




