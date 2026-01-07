// components/layout/DashboardLayout.tsx
'use client'

import CustomerNavbar from '@/app/components/CustomerNavbar';
import { useState, ReactNode } from 'react';


interface DashboardLayoutProps {
  children: ReactNode;
  userRole?: 'vendor' | 'admin' | 'superadmin' | 'customer';
}

const DashboardLayout = ({ children, userRole = 'vendor' }: DashboardLayoutProps) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar with Sidebar */}
      <CustomerNavbar
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Area */}
      <main className={`
        min-h-screen pt-[80px] transition-all duration-300 ease-in-out
        ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}
      `}>
        <div className="p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </main>

      {/* Mobile Menu Overlay - prevent scrolling when open */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden" />
      )}
    </div>
  );
};

export default DashboardLayout;