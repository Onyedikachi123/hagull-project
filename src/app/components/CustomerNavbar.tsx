'use client'

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { User } from "lucide-react";
import CustomerMenu from "./CustomerMenu";

// Define interface for profile data
interface ProfileData {
  profileImage: string;
  firstName: string;
  lastName: string;
}

const CustomerNavbar = ({
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  isMobileMenuOpen,
  setIsMobileMenuOpen
}: {
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (value: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
}) => {
    const pathname = usePathname();
    const [profileImage, setProfileImage] = useState<string>('');
    const [userName, setUserName] = useState<string>('');
    const [userRole, setUserRole] = useState<string>('Admin');

    // Function to get page title from pathname
    const getPageTitle = () => {
        const path = pathname?.split('/customer')[1] || 'customer';
        return path.replace('/', '').charAt(0).toUpperCase() + path.replace('/', '').slice(1);
    };
    
    useEffect(() => { 
      // Load profile data from localStorage on mount
      const loadProfileData = () => {
        if (typeof window !== 'undefined') {
          const profileDataString = localStorage?.getItem('profileData');
          if (profileDataString) {
            try {
              const profileData: ProfileData = JSON.parse(profileDataString);
              setProfileImage(profileData.profileImage || '');
              setUserName(`${profileData.firstName} ${profileData.lastName}`.trim() || 'Guest User');
            } catch (error) {
              console.error('Error parsing profile data:', error);
            }
          }
        }
      };

      loadProfileData();
  
      // Listen for profile image updates
      const handleProfileImageUpdate = (event: CustomEvent<string>) => {
        setProfileImage(event.detail);
        loadProfileData();
      };
  
      if (typeof window !== 'undefined') {
        window.addEventListener('profileImageUpdated', handleProfileImageUpdate as EventListener);
  
        return () => {
          window.removeEventListener('profileImageUpdated', handleProfileImageUpdate as EventListener);
        };
      }
    }, []);

    // Profile Image Component
    const ProfileImageComponent = ({ size = 40 }: { size?: number }) => (
      <div 
        className="bg-blue-300 rounded-full flex justify-center items-center relative overflow-hidden flex-shrink-0"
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
            {/* Desktop Sidebar - fixed positioning */}
            <div className={`
                hidden md:flex flex-col fixed left-0 top-0 h-full bg-white shadow-lg z-30 
                ${isSidebarCollapsed ? 'w-20' : 'w-64'} 
                transition-all duration-300 ease-in-out
            `}>
                <div className="p-4 border-b border-gray-100">
                    <Link href="/vendor/maindashboard">
                        <Image
                            src="/hagull-logo.svg"
                            alt="Logo"
                            width={isSidebarCollapsed ? 40 : 120}
                            height={isSidebarCollapsed ? 40 : 39}
                            className="object-contain"
                        />
                    </Link>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <CustomerMenu isCollapsed={isSidebarCollapsed} setIsCollapsed={setIsSidebarCollapsed} />
                </div>
            </div>

            {/* Top Navbar - fixed positioning */}
            <div className={`
                fixed top-0 right-0 z-20 bg-white shadow-sm border-b border-gray-200
                ${isSidebarCollapsed ? 'md:left-20' : 'md:left-64'} 
                left-0 transition-all duration-300 ease-in-out h-[80px]
            `}>
                <div className="flex items-center justify-between p-4 md:px-8 md:py-4 h-full">
                    
                    {/* Mobile Header */}
                    <div className="md:hidden flex justify-between items-center w-full">
                        <Link href="/vendor/maindashboard">
                            <Image
                                src="/logo.png"
                                alt="Logo"
                                width={120}
                                height={39}
                                className="object-contain"
                            />
                        </Link>
                        
                        <button 
                            className="flex flex-col justify-center items-center w-8 h-8 z-50"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span className={`
                                h-0.5 w-6 bg-gray-600 transition-all duration-300 rounded-full
                                ${isMobileMenuOpen ? 'transform rotate-45 translate-y-1.5' : 'mb-1'}
                            `}></span>
                            <span className={`
                                h-0.5 w-6 bg-gray-600 mb-1 rounded-full transition-all duration-300
                                ${isMobileMenuOpen ? 'opacity-0' : ''}
                            `}></span>
                            <span className={`
                                h-0.5 w-6 bg-gray-600 transition-all duration-300 rounded-full
                                ${isMobileMenuOpen ? 'transform -rotate-45 -translate-y-1.5' : ''}
                            `}></span>
                        </button>
                    </div>

                    {/* Desktop Content */}
                    <div className="hidden md:flex items-center justify-between w-full">
                        {/* Page Title and Search */}
                        <div className="flex items-center gap-8">
                            <div className="flex-shrink-0">
                                <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">
                                    {getPageTitle()}
                                </h1>
                            </div>

                            <div className="flex items-center gap-2 text-sm rounded-lg ring-1 ring-gray-300 px-3 py-2 bg-gray-50 min-w-[250px]">
                                <Image src="/icon.svg" alt="search Icon" width={16} height={16} />
                                <input 
                                    type="text" 
                                    placeholder="Search..." 
                                    className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
                                />
                            </div>
                        </div>

                        {/* Icons and Profile */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3">
                                <button className="bg-gray-50 hover:bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center cursor-pointer transition-colors">
                                    <Image src="/chat_bubble.svg" alt="Messages" width={20} height={20} />
                                </button>
                                <button className="bg-gray-50 hover:bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center cursor-pointer transition-colors relative">
                                    <Image src="/notifications.svg" alt="Notifications" width={20} height={20} />
                                </button>
                                <Link href="/HelpCenter" className="bg-gray-50 hover:bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center cursor-pointer transition-colors">
                                    <Image src="/help.svg" alt="Help" width={20} height={20} />
                                </Link>
                            </div>

                            {/* Profile Section */}
                            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
                                <Link href="/profile/Profile" className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 transition-colors">
                                    <ProfileImageComponent />
                                    <div className="hidden lg:flex flex-col">
                                        <span className="text-sm font-medium text-gray-800 truncate max-w-[120px]">
                                            {userName}
                                        </span>
                                        <span className="text-xs text-gray-500">{userRole}</span>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <>
                    {/* Backdrop */}
                    <div 
                        className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    
                    {/* Mobile Menu */}
                    <div className="md:hidden fixed inset-0 top-[80px] bg-white z-50 overflow-y-auto">
                        <div className="p-6">
                            {/* Page Title */}
                            <div className="mb-6">
                                <h1 className="text-2xl font-semibold text-gray-800">
                                    {getPageTitle()}
                                </h1>
                            </div>
                            
                            {/* Mobile Search */}
                            <div className="flex items-center gap-2 text-sm rounded-lg ring-1 ring-gray-300 px-3 py-3 mb-6 bg-gray-50">
                                <Image src="/icon.svg" alt="search Icon" width={16} height={16} />
                                <input 
                                    type="text" 
                                    placeholder="Search..." 
                                    className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
                                />
                            </div>
                            
                            {/* Mobile Profile */}
                            <div className="mb-6 pb-6 border-b border-gray-200">
                                <Link 
                                    href="/profile/Profile" 
                                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <ProfileImageComponent size={48} />
                                    <div>
                                        <div className="text-base font-medium text-gray-800">
                                            {userName}
                                        </div>
                                        <div className="text-sm text-gray-500">{userRole}</div>
                                    </div>
                                </Link>
                            </div>

                            {/* Mobile Action Items */}
                            <div className="mb-6 pb-6 border-b border-gray-200">
                                <div className="space-y-4">
                                    <button className="flex items-center gap-4 w-full p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                                            <Image src="/chat_bubble.svg" alt="Messages" width={20} height={20} />
                                        </div>
                                        <span className="text-base text-gray-700">Messages</span>
                                    </button>
                                    
                                    <button className="flex items-center gap-4 w-full p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                                            <Image src="/notifications.svg" alt="Notifications" width={20} height={20} />
                                        </div>
                                        <span className="text-base text-gray-700">Notifications</span>
                                    </button>
                                    
                                    <Link 
                                        href="/HelpCenter" 
                                        className="flex items-center gap-4 w-full p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                                            <Image src="/help.svg" alt="Help" width={20} height={20} />
                                        </div>
                                        <span className="text-base text-gray-700">Help Center</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Mobile Menu Items */}
                            <div onClick={() => setIsMobileMenuOpen(false)}>
                                <CustomerMenu isCollapsed={false} setIsCollapsed={() => {}} />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default CustomerNavbar;