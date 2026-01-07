"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import { ROUTE_ACCESS, PUBLIC_ROUTES, KYC_ROUTES } from "@/lib/auth/routeAccess";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, role, hydrate } = useUserStore();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const hydrated = hydrate();
    setIsHydrated(true);
  }, [hydrate]);

  useEffect(() => {
    if (!isHydrated) return;

    // 1. Check if public route
    const isPublic = PUBLIC_ROUTES.some((route: string) => pathname.startsWith(route));
    if (isPublic) return;


    // 2. Check Auth
    if (!user) {
      router.replace(`/login?from=${pathname}`);
      return;
    }

    // 3. Check KYC
    // We now allow unverified users to access the dashboard (Skip logic).
    // So we REMOVE the auto-redirect to /kyc here.
    const isVerified = user.identityVerified;
    const isKycRoute = KYC_ROUTES.some((route: string) => pathname.startsWith(route));
    
    // if (!isVerified && !isKycRoute) {
    //   router.replace("/kyc");
    //   return;
    // }



    if (isVerified && isKycRoute) {
       // Redirect verified users out of KYC
       const dashboard = role === "vendor" ? "/vendor" : role === "admin" ? "/admin" : "/customer";
       router.replace(dashboard);
       return;
    }


    // 4. Check RBAC
    if (role) {
      const allowedRoutes = ROUTE_ACCESS[role] || [];
      const isAllowed = allowedRoutes.some((route) => pathname.startsWith(route));

      if (!isAllowed) {
        const dashboard = role === "vendor" ? "/vendor" : role === "admin" ? "/admin" : "/customer";
        router.replace(dashboard);
      }
    }
  }, [isHydrated, user, role, pathname, router]);

  if (!isHydrated) {
    return null; // or a loading spinner
  }

  // While checking auth/role, we might want to show nothing or a spinner to prevent flicker
  // if the user is about to be redirected.
  // However, since we have middleware, this component acts as a fallback/sync mechanism.
  // So we can render children, but maybe hide them if we detect a mismatch?
  // For now, render children.
  return <>{children}</>;
}
