"use client";

import { ReactNode, useState } from "react";
import VendorNavbar from "@/app/components/VendorNavbar"; 

export default function VendorLayout({ children }: { children: ReactNode }) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* VendorNavbar handles both sidebar and top navbar */}
      <VendorNavbar 
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      {/* Main content area */}
      <main className={`
        transition-all duration-300 ease-in-out pt-[80px]
        ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}
      `}>
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}