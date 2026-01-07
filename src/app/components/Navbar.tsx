"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { User, Menu } from "lucide-react";

interface ProfileData {
  profileImage: string;
  firstName: string;
  lastName: string;
}

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const [profileImage, setProfileImage] = useState<string>("");
  const [userName, setUserName] = useState<string>("Guest User");
  const [userRole, setUserRole] = useState<string>("User");

  const getPageTitle = () => {
    const path = pathname?.split("/")[1] || "dashboard";
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  useEffect(() => {
    const loadProfileData = () => {
      const profileDataString = localStorage.getItem("profileData");
      if (profileDataString) {
        try {
          const profileData: ProfileData = JSON.parse(profileDataString);
          setProfileImage(profileData.profileImage || "");
          setUserName(
            `${profileData.firstName} ${profileData.lastName}`.trim() ||
              "Guest User"
          );
        } catch (error) {
          console.error("Error parsing profile data:", error);
        }
      }
    };

    loadProfileData();

    const handleProfileImageUpdate = (event: CustomEvent<string>) => {
      setProfileImage(event.detail);
      loadProfileData();
    };

    window.addEventListener(
      "profileImageUpdated",
      handleProfileImageUpdate as EventListener
    );

    return () => {
      window.removeEventListener(
        "profileImageUpdated",
        handleProfileImageUpdate as EventListener
      );
    };
  }, []);

  const ProfileImageComponent = ({ size = 40 }: { size?: number }) => (
    <div
      className="bg-blue-300 rounded-full flex justify-center items-center overflow-hidden relative"
      style={{ width: size, height: size }}
    >
      {profileImage ? (
        <Image src={profileImage} alt="Profile" fill className="object-cover" />
      ) : (
        <User size={size / 2} className="text-gray-400" />
      )}
    </div>
  );

  return (
    <>
      <nav className="flex items-center justify-between bg-white shadow-sm px-4 py-3 lg:px-8">
        <div className="flex items-center gap-3 lg:w-1/5 xl:w-1/6">
          <Link href="/" className="flex items-center">
            <Image src="/hagull-logo.svg" alt="Logo" width={120} height={39} />
          </Link>
        </div>

        <div className="flex-1 flex justify-end lg:justify-normal w-full">
          <div className="flex flex-grow justify-end lg:justify-between">
            <div className="hidden lg:flex justify-center items-center gap-8">
              <h1 className="text-2xl font-semibold">{getPageTitle()}</h1>

              <div className="flex items-center bg-gray-100 rounded-lg px-3 py-1 ring-1 ring-gray-300">
                <Image src="/icon.svg" alt="Search" width={16} height={16} />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent outline-none px-2 w-64 text-sm"
                />
              </div>
            </div>

            {/* Right: Icons and Profile */}
            <div className="flex items-center gap-4">
              {/* Notification Icons */}
              <div className="hidden lg:flex items-center gap-3">
                {[
                  { icon: "chat_bubble", alt: "message Icon" },
                  { icon: "notifications", alt: "notifications Icon" },
                  { icon: "help", alt: "help Icon", href: "/HelpCenter" }
                ].map(({ icon, alt, href }, index) => {
                  if (href) {
                    return (
                      <Link
                        key={index}
                        href={href}
                        className="bg-white rounded-full p-2 hover:bg-gray-100 transition cursor-pointer relative"
                      >
                        <Image
                          src={`/${icon}.svg`}
                          alt={alt}
                          width={20}
                          height={20}
                        />
                      </Link>
                    );
                  } else {
                    return (
                      <div
                        key={index}
                        className="bg-white rounded-full p-2 hover:bg-gray-100 transition cursor-pointer relative"
                      >
                        <Image
                          src={`/${icon}.svg`}
                          alt={alt}
                          width={20}
                          height={20}
                        />
                      </div>
                    );
                  }
                })}
              </div>

              {/* Profile */}
              <Link
                href="/profile/Profile"
                className="hidden lg:flex items-center gap-2"
              >
                <ProfileImageComponent />
                <div className="hidden sm:flex flex-col">
                  <span className="text-sm font-semibold">{userName}</span>
                  <span className="text-xs text-gray-500">{userRole}</span>
                </div>
              </Link>
              
              <button
                className="lg:hidden p-1"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[70px] bg-white z-30 p-4 overflow-y-auto">
          <div className="flex flex-col gap-6">
            <h1 className="text-xl font-semibold">{getPageTitle()}</h1>

            {/* Mobile Search */}
            <div className="flex items-center w-full md:w-1/2 bg-gray-100 rounded-lg px-3 py-2 ring-1 ring-gray-300">
              <Image src="/icon.svg" alt="Search" width={16} height={16} />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none px-2 flex-1 text-sm"
              />
            </div>

            {/* Profile */}
            <Link href="/profile/Profile" className="flex items-center gap-3">
              <ProfileImageComponent size={50} />
              <div className="flex flex-col">
                <span className="font-semibold">{userName}</span>
                <span className="text-xs text-gray-500">{userRole}</span>
              </div>
            </Link>

            {/* Menu Icons */}
            <div className="flex flex-col gap-4">
              {[
                { icon: "chat_bubble", label: "Messages" },
                { icon: "notifications", label: "Notifications" },
                { icon: "help", label: "Help", href: "/HelpCenter" },
              ].map(({ icon, label, href }, index) => {
                if (href) {
                  return (
                    <Link key={index} href={href} className="flex items-center gap-4">
                      <Image
                        src={`/${icon}.svg`}
                        alt={`${label} icon`}
                        width={24}
                        height={24}
                      />
                      <span className="text-sm">{label}</span>
                    </Link>
                  );
                } else {
                  return (
                    <div key={index} className="flex items-center gap-4">
                      <Image
                        src={`/${icon}.svg`}
                        alt={`${label} icon`}
                        width={24}
                        height={24}
                      />
                      <span className="text-sm">{label}</span>
                    </div>
                  );
                }
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;