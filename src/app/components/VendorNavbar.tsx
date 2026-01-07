"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { User, LogOut, ChevronDown } from "lucide-react";
import VendorMenu from "./VendorMenu";
import { toast } from "react-toastify";
import { useUserStore } from "@/store/userStore";
import { useUserDisplay } from "@/hooks/useUserDisplay";

const VendorNavbar = ({
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: {
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (value: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Zustand store & Custom Hook
  const { hydrate } = useUserStore();
  const { displayName, userEmail, displayRole, profileImage, logout } = useUserDisplay();

  useEffect(() => {
    const ok = hydrate();

    if (!ok) {
      // STORAGE CORRUPTED → show toast
      toast.error("Session expired. Please log in again.");
      router.push("/login");
    }
  }, []);

  const getPageTitle = () => {
    const path = pathname?.split("/vendor")[1] || "vendor";
    return (
      path.replace("/", "").charAt(0).toUpperCase() +
      path.replace("/", "").slice(1)
    );
  };

  // Close dropdown if click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const handleLogout = () => {
    logout(); // clears store
    setDropdownOpen(false);
    router.push("/login"); // <-- no toast, clean logout
  };

  const ProfileImageComponent = ({ size = 40 }: { size?: number }) => (
    <div
      className="rounded-full flex justify-center items-center relative overflow-hidden flex-shrink-0"
      style={{ width: size, height: size }}
    >
      {profileImage ? (
        <Image
          src={profileImage}
          alt="Profile"
          width={size}
          height={size}
          className="object-cover rounded-full"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <User className="text-gray-400" size={size * 0.6} />
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className={`
                hidden md:flex flex-col fixed left-0 top-0 h-full bg-white shadow-lg z-30 
                ${isSidebarCollapsed ? "w-20" : "w-64"} 
                transition-all duration-300 ease-in-out
            `}
      >
        <div className="p-4 border-b border-gray-100">
          <Image
            src="/logo.png"
            alt="Logo"
            width={isSidebarCollapsed ? 40 : 120}
            height={isSidebarCollapsed ? 40 : 39}
            className="object-contain"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          <VendorMenu
            isCollapsed={isSidebarCollapsed}
            setIsCollapsed={setIsSidebarCollapsed}
          />
        </div>
      </div>

      {/* Top Navbar */}
      <div
        className={`
                fixed top-0 right-0 z-20 bg-white shadow-sm border-b border-gray-200
                ${isSidebarCollapsed ? "md:left-20" : "md:left-64"} 
                left-0 transition-all duration-300 ease-in-out h-[80px]
            `}
      >
        <div className="flex items-center justify-between p-4 md:px-8 md:py-4 h-full">
          {/* Mobile Header */}
          <div className="md:hidden flex justify-between items-center w-full">
            <Image
              src="/hagull-logo.svg"
              alt="Logo"
              width={120}
              height={39}
              className="object-contain"
            />
            <button
              className="flex flex-col justify-center items-center w-8 h-8 z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`
                                h-0.5 w-6 bg-gray-600 transition-all duration-300 rounded-full
                                ${isMobileMenuOpen
                    ? "transform rotate-45 translate-y-1.5"
                    : "mb-1"
                  }
                            `}
              ></span>
              <span
                className={`
                                h-0.5 w-6 bg-gray-600 mb-1 rounded-full transition-all duration-300
                                ${isMobileMenuOpen ? "opacity-0" : ""}
                            `}
              ></span>
              <span
                className={`
                                h-0.5 w-6 bg-gray-600 transition-all duration-300 rounded-full
                                ${isMobileMenuOpen
                    ? "transform -rotate-45 -translate-y-1.5"
                    : ""
                  }
                            `}
              ></span>
            </button>
          </div>

          {/* Desktop Content */}
          <div className="hidden md:flex items-center justify-between w-full">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">
                {getPageTitle()}
              </h1>
              <div className="flex items-center gap-2 text-sm rounded-lg ring-1 ring-gray-300 px-3 py-2 bg-gray-50 min-w-[250px]">
                <Image
                  src="/icon.svg"
                  alt="search Icon"
                  width={16}
                  height={16}
                />
                <input
                  type="text"
                  placeholder="Search..."
                  className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <button className="bg-gray-50 hover:bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center cursor-pointer transition-colors">
                  <Image
                    src="/chat_bubble.svg"
                    alt="Messages"
                    width={20}
                    height={20}
                  />
                </button>
                <button className="bg-gray-50 hover:bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center cursor-pointer transition-colors">
                  <Image
                    src="/notifications.svg"
                    alt="Notifications"
                    width={20}
                    height={20}
                  />
                </button>
              </div>

              {/* Profile Dropdown */}
              <div className="ml-4 relative" ref={dropdownRef}>
                <button
                  onClick={toggleDropdown}
                  className="flex items-center gap-2 rounded-full p-1  hover:bg-gray-100 transition"
                >
                  <ProfileImageComponent />
                  <ChevronDown size={16} />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-lg overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-gray-200">
                      {/* <p className="text-sm font-medium text-gray-800 truncate">
                        {displayName}
                      </p> */}
                      <p className="text-xs text-gray-500 truncate">
                        {userEmail}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {displayRole}
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="md:hidden fixed inset-0 top-[80px] bg-white z-50 overflow-y-auto">
            <div className="p-6">
              <h1 className="text-2xl font-semibold text-gray-800 mb-6">
                {getPageTitle()}
              </h1>
              <div className="flex items-center gap-2 text-sm rounded-lg ring-1 ring-gray-300 px-3 py-3 mb-6 bg-gray-50">
                <Image
                  src="/icon.svg"
                  alt="search Icon"
                  width={16}
                  height={16}
                />
                <input
                  type="text"
                  placeholder="Search..."
                  className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
                />
              </div>

              {/* Mobile Profile */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <ProfileImageComponent size={48} />
                  <div>
                    <div className="text-base font-medium text-gray-800">
                      {displayName}
                    </div>
                    <div className="text-sm text-gray-500">{displayRole}</div>
                    <div className="text-xs text-gray-400">{userEmail}</div>
                  </div>
                </div>
              </div>

              <div onClick={() => setIsMobileMenuOpen(false)}>
                <VendorMenu isCollapsed={false} setIsCollapsed={() => { }} />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default VendorNavbar;
