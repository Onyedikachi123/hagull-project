import { useUserStore } from "@/store/userStore";

export const useUserDisplay = () => {
  const { user, role, logout } = useUserStore();

  const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

  const firstName = user?.firstName || user?.first_name || "";
  const lastName = user?.surname || user?.last_name || "";
  
  // Logic from VendorNavbar for fallback display name
  const rawDisplayName = firstName || user?.email?.split("@")[0] || "Guest User";
  const displayName = capitalize(rawDisplayName);
  
  const userEmail = user?.email || "user@example.com";
  
  const displayRole = role
    ? role.charAt(0).toUpperCase() + role.slice(1)
    : "Guest";
    
  const profileImage = user?.profileImage || "";

  // Fallback for greeting: Use name if available, otherwise email/guest
  const greetingName = firstName 
    ? `${capitalize(firstName)} ${capitalize(lastName)}`.trim() 
    : displayName;

  return {
    user,
    role,
    firstName,
    lastName,
    displayName,
    greetingName,
    userEmail,
    displayRole,
    profileImage,
    logout
  };
};
