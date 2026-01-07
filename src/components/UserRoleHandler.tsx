// src/components/UserRoleHandler.tsx
'use client';
import { useEffect } from 'react';
import { useUserStore } from '@/store/userStore';

interface UserRoleHandlerProps {
  children: React.ReactNode;
}

const UserRoleHandler: React.FC<UserRoleHandlerProps> = ({ children }) => {
  const { user, role, setUserRole } = useUserStore();

  useEffect(() => {
    // Ensure role is set from user.user_type if it's not already set
    if (user?.user_type && !role) {
      console.log('Setting role from user.user_type:', user.user_type);
      setUserRole(user.user_type as 'vendor' | 'customer' | 'admin');
    }
  }, [user, role, setUserRole]);

  return <>{children}</>;
};

export default UserRoleHandler;