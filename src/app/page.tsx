import { redirect } from "next/navigation";

type UserRole = "vendor" | "admin" | "superadmin" | "customer";

const getUserRole = (): UserRole => "vendor";

const roleRedirectMap: Record<UserRole, string> = {
  admin: "/admin/dashboard",
  superadmin: "/super-admin/maindashboard",
  customer: "/customer/customerdashboard",
  vendor: "/vendor/dashboard",
};

export default function Home() {
  const userRole = getUserRole();
  redirect(roleRedirectMap[userRole] ?? "/login");
}
