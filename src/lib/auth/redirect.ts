import { UserRole } from "./roles";

export const getDashboardForRole = (role: UserRole): string => {
  switch (role) {
    case "vendor":
      return "/vendor/dashboard";
    case "customer":
      return "/customer/dashboard";
    case "admin":
      return "/admin/dashboard";
    default:
      return "/login";
  }
};
