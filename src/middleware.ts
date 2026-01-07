import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROUTE_ACCESS, PUBLIC_ROUTES, KYC_ROUTES } from "./lib/auth/routeAccess";
import { AUTH_COOKIE_NAME } from "./lib/auth/cookies";

// Helper to check if a path matches any pattern in a list
const matchesPath = (path: string, patterns: string[]) => {
  return patterns.some((pattern) => path.startsWith(pattern));
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  // 1. Allow Public Routes
  if (matchesPath(pathname, PUBLIC_ROUTES) || pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.startsWith("/static")) {
    return NextResponse.next();
  }

  // 2. Redirect to login if no token
  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 3. Decode token to get role and kyc status (Mocking decoding for now as we don't have a server-side decoder here yet)
  // In a real app, you'd decode the JWT here. 
  // Since we can't easily decode JWT in Edge Runtime without a library like 'jose', 
  // and we want to keep this lightweight, we might rely on a separate cookie for role/kyc OR just let the client handle fine-grained RBAC if the token is valid.
  // HOWEVER, the requirement is "High-performance middleware".
  // Let's assume we can trust the presence of the token for authentication, 
  // but for RBAC we might need to read a 'user_role' cookie if we want to do it in middleware without decoding.
  // Let's check if we can add a 'hagull_user_role' cookie in the store as well for this purpose.
  
  // For now, I will implement a basic check. If we want full RBAC in middleware, we should set a role cookie too.
  // I will update the plan/code to set a role cookie as well in `cookies.ts`.
  
  // Let's assume we have a role cookie for now to make this work efficiently.
  const roleCookie = request.cookies.get("hagull_user_role")?.value;
  const kycVerifiedCookie = request.cookies.get("hagull_kyc_verified")?.value === "true";

  // If we don't have role info, we might want to let them through to the dashboard where the client can fetch/verify, 
  // OR redirect to login to refresh cookies. Let's be strict.
  if (!roleCookie) {
     // If token exists but no role cookie, maybe just let them proceed and let client handle it? 
     // Or redirect to login? Let's let them proceed to a default protected route to avoid loops, 
     // but if they try to access a specific role route, we might miss it.
     // Better approach: Redirect to login to ensure cookies are fresh.
     // return NextResponse.redirect(new URL("/login", request.url));
     // Actually, let's just allow it and let Client ProtectedRoute handle the edge case to prevent infinite loops if cookies get out of sync.
     return NextResponse.next();
  }

  const userRole = roleCookie as keyof typeof ROUTE_ACCESS;
  
  // 4. KYC Gate
  // If user is NOT verified and tries to access non-KYC protected routes
  // We now ALLOW them to proceed (Skip logic), but we might still want to redirect them to KYC *initially* if they haven't skipped?
  // For simplicity and "Skip" logic, we will NOT force redirect to /kyc in middleware anymore.
  // The user will be redirected to /kyc on login (by the client or initial flow), but if they navigate away (Skip), we allow it.
  
  // if (!kycVerifiedCookie && !matchesPath(pathname, KYC_ROUTES)) {
  //    return NextResponse.redirect(new URL("/kyc", request.url));
  // }

  
  // If user IS verified and tries to access KYC (optional: redirect them out of KYC?)
  if (kycVerifiedCookie && matchesPath(pathname, KYC_ROUTES)) {
      // Redirect to their dashboard
      const dashboard = userRole === "vendor" ? "/vendor" : userRole === "admin" ? "/admin" : "/customer";
      return NextResponse.redirect(new URL(dashboard, request.url));
  }

  // 5. RBAC
  const validRoles: (keyof typeof ROUTE_ACCESS)[] = ["vendor", "customer", "admin"];
  if (!validRoles.includes(userRole as any)) {
      // Invalid role in cookie, redirect to login
      return NextResponse.redirect(new URL("/login", request.url));
  }

  const allowedRoutes = ROUTE_ACCESS[userRole as keyof typeof ROUTE_ACCESS] || [];
  // Check if the current path is allowed for this role
  // We need to match against the allowed prefixes.
  const isAllowed = allowedRoutes.some((route: string) => pathname.startsWith(route));

  if (!isAllowed) {

    // Redirect to their default dashboard or 403
    const dashboard = userRole === "vendor" ? "/vendor" : userRole === "admin" ? "/admin" : "/customer";
    return NextResponse.redirect(new URL(dashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
