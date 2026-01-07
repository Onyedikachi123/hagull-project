import { UserRole } from "./roles";

export const ROUTE_ACCESS: Record<Exclude<UserRole, null>, string[]> = {
  vendor: ["/vendor", "/kyc"],
  customer: ["/customer", "/kyc"],
  admin: ["/admin", "/kyc"],
};

export const PUBLIC_ROUTES = [
  "/login",
  "/register",
  "/forgotPassword",
  "/resetPassword",
  "/",
];

export const KYC_ROUTES = ["/kyc"];
