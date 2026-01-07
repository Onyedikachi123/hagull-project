import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import { toast } from "react-toastify"; // Assuming react-toastify is used based on package.json

export const useKYCGuard = () => {
  const { user } = useUserStore();
  const router = useRouter();

  const checkKYC = (action: () => void) => {
    if (user?.identityVerified) {
      action();
    } else {
      toast.error("Please complete KYC to perform this action.");
      // Optional: Redirect to KYC or just show toast
      // router.push("/kyc"); 
    }
  };

  return { checkKYC, isVerified: !!user?.identityVerified };
};
