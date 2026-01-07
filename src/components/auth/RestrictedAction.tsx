import React from "react";
import { useKYCGuard } from "@/hooks/useKYCGuard";

interface RestrictedActionProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const RestrictedAction: React.FC<RestrictedActionProps> = ({ children, fallback }) => {
  const { isVerified } = useKYCGuard();

  if (isVerified) {
    return <>{children}</>;
  }

  return fallback ? <>{fallback}</> : null;
};
