import { useUserStore } from "@/store/userStore";
import type { User } from "@/types";

export type UserRole = "vendor" | "customer" | "admin" | null;

export const normalizeUserRole = (role: string | null | undefined): UserRole => {
  if (!role) return null;
  const r = role.toLowerCase().trim();
  switch (r) {
    case "vendor":
    case "seller":
      return "vendor";
    case "customer":
    case "buyer":
      return "customer";
    case "admin":
    case "administrator":
      return "admin";
    default:
      return null;
  }
};

export const setUserWithRole = (user: User, accessToken: string) => {
  const { setUser } = useUserStore.getState();

  // kachi: normalize role to ensure ProtectedRoute sees it
  const rawRole = user.user_type || user.role || null;
  const normalizedRole = normalizeUserRole(rawRole);

  console.log("Setting user:", { userId: user.id, rawRole, normalizedRole }); // kachi: debug info

  // Set cookies for middleware
  if (normalizedRole) {
      const { setAuthCookies } = require("@/lib/auth/cookies");
      setAuthCookies(accessToken, normalizedRole, user.identityVerified);
  }

  setUser(user, accessToken, normalizedRole); // kachi: now correctly sets role
};

