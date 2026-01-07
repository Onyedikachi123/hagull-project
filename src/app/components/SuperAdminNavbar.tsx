'use client'

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { User } from "lucide-react";

// Define interface for profile data
interface ProfileData {
  profileImage: string;
  firstName: string;
  lastName: string;
}

const SuperAdminNavbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const [profileImage, setProfileImage] = useState<string>('');
    const [userName, setUserName] = useState<string>('');
    const [userRole, setUserRole] = useState<string>('Admin'); // Default role

    // Function to get page title from pathname
    const getPageTitle = () => {
        const path = pathname?.split('/admin')[1] || 'admin';
        return path.replace('/', '').charAt(0).toUpperCase() + path.replace('/', '').slice(1);
    };
    
    useEffect(() => { 
      // Load profile data from localStorage on mount
      const loadProfileData = () => {
        const profileDataString = localStorage.getItem('profileData');
        if (profileDataString) {
          try {
            const profileData: ProfileData = JSON.parse(profileDataString);
            setProfileImage(profileData.profileImage || '');
            setUserName(`${profileData.firstName} ${profileData.lastName}`.trim() || 'Guest User');
          } catch (error) {
            console.error('Error parsing profile data:', error);
          }
        }
      };

      loadProfileData();
  
      // Listen for profile image updates
      const handleProfileImageUpdate = (event: CustomEvent<string>) => {
        setProfileImage(event.detail);
        loadProfileData(); // Reload all profile data when image is updated
      };
  
      window.addEventListener('profileImageUpdated', handleProfileImageUpdate as EventListener);
  
      return () => {
        window.removeEventListener('profileImageUpdated', handleProfileImageUpdate as EventListener);
      };
    }, []);

    // Profile Image Component to reuse in both mobile and desktop views
    const ProfileImageComponent = ({ size = 40 }: { size?: number }) => (
      <div className={`bg-blue-300 rounded-full justify-center items-center flex relative overflow-hidden`}
           style={{ width: size, height: size }}>
        {profileImage ? (
          <Image
            src={profileImage}
            alt="Profile"
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <User className={`w-${size/4} h-${size/4} text-gray-400`} />
          </div>
        )}
      </div>
    );

    return (
        <>
            <div className="flex items-center justify-between p-8 bg-white shadow-sm relative">
                {/* Mobile Header */}
                <div className="md:hidden flex justify-between items-center w-full">
                    <div className="">
                        <Link href="/admin/dashboard" className="md:hidden">
                            <Image
                                className=""
                                src="/hagull-logo.svg"
                                alt="Logo"
                                width={120}
                                height={39}
                            />
                        </Link>
                    </div>
                    <div className="">
                        <button 
                            className="flex flex-col justify-center items-center w-8 h-8"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span className={`h-0.5 w-6 bg-gray-600 transition-all duration-300 ${isMenuOpen ? 'transform rotate-45 translate-y-1.5' : 'mb-1'}`}></span>
                            <span className={`h-0.5 w-6 bg-gray-600 mb-1 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`h-0.5 w-6 bg-gray-600 transition-all duration-300 ${isMenuOpen ? 'transform -rotate-45 -translate-y-1.5' : ''}`}></span>
                        </button>
                    </div>
                </div>

                {/* Search bar and Header */}
                <div className="flex gap-10">
                    <div className="flex-1 md:flex-none hidden md:block">
                        <h1 className="text-3xl  font-semibold">{getPageTitle()}</h1>
                    </div>

                    <div className="hidden md:flex items-center gap-2 text-xs rounded-lg ring-[1.5px] ring-gray-300 px-2 bg-gray-200">
                        <Image src="/icon.svg" alt="search Icon" width={14} height={14} />
                        <input 
                            type="text" 
                            placeholder="Search..." 
                            className="w-[200px] p-2 bg-transparent outline-none"
                        />
                    </div>
                </div>

                {/* Icons and User Profile */}
                <div className="flex items-center gap-4 justify-end pr-10">
                    <div className="hidden sm:flex items-center gap-4">
                        <div className="bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer">
                            <Image src="/chat_bubble.svg" alt="message Icon" width={20} height={20} />
                        </div>
                        <div className="bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer relative">
                            <Image src="/notifications.svg" alt="notifications Icon" width={20} height={20} />
                        </div>
                        <div className="bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer relative">
                           <Link href="/HelpCenter">
                           <Image src="/help.svg" alt="help Icon" width={20} height={20} />
                           </Link>
                        </div>
                    </div>

                    {/* Desktop Profile Section */}
                    <div className="hidden md:block">
                        <div className="items-center gap-2 flex">
                            <Link href="/profile/Profile">
                                <ProfileImageComponent />
                            </Link>
                            <div className="hidden sm:flex flex-col">
                                <span className="text-xs leading-3 font-medium">{userName}</span>
                                <span className="text-[10px] text-gray-500">{userRole}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden fixed inset-0 top-[72px] bg-white z-10 p-4 px-28">
                    <div className="flex flex-col space-y-4">
                        <div className="flex-1 md:flex-none">
                            <h1 className="text-3xl font-semibold">{getPageTitle()}</h1>
                        </div>
                        
                        {/* Mobile Search */}
                        <div className="flex items-center gap-2 text-xs rounded-lg ring-[1.5px] ring-gray-300 px-2">
                            <Image src="/icon.svg" alt="search Icon" width={14} height={14} />
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                className="w-full p-2 bg-transparent outline-none"
                            />
                        </div>
                        
                        {/* Mobile Profile and Icons */}
                        <div className="sm:hidden flex flex-col justify-around py-4 border-b">
                            <Link href="/profile/Profile" className="flex flex-col items-start gap-1 mb-4">
                                <div className="flex gap-2 items-center">
                                    <ProfileImageComponent size={40} />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">{userName}</span>
                                        <span className="text-xs text-gray-500">{userRole}</span>
                                    </div>
                                </div>
                            </Link>

                            <div className="flex flex-col items-start gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 flex items-center">
                                        <Image src="/chat_bubble.svg" alt="message Icon" width={24} height={24} />
                                    </div>
                                    <span className="text-xs">Messages</span>
                                </div>
                                
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 flex items-center">
                                        <Image src="/notifications.svg" alt="notifications Icon" width={24} height={24} />
                                    </div>
                                    <span className="text-xs">Notifications</span>
                                </div>
                                
                                <div className="flex items-center gap-3">
                                    <Link href="/Help Center">
                                    <div className="w-10 h-10 flex items-center">
                                        <Image src="/help.svg" alt="help Icon" width={24} height={24} />
                                    </div>
                                    <span className="text-xs">Help</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SuperAdminNavbar;