'use client'

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { User } from 'lucide-react';

interface ProfileData {
  firstName: string;
  lastName: string;
  contactNumber: string;
  emailAddress: string;
  streetAddress: string;
  profileImage: string;
}

const Profile: React.FC = () => {
  const router = useRouter();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);

  useEffect(() => {
    const storedData = localStorage.getItem('profileData');
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      const { password, ...safeProfileData } = parsedData;
      setProfileData(safeProfileData);
    }
  }, []);

  if (!profileData) {
    return <div>Loading...</div>;
  }

  const handleEditClick = () => {
    router.push('/vendor/profile/edit');
  };

  // Custom rendering for each field
  const renderNameField = () => (
    <div className=" p-3  flex items-start justify-between w-full text-base  text-[#00353E] font-medium ">
     
    
        <p className="">Full Name:</p>
        <p className="">
          {profileData.firstName} {profileData.lastName}
        </p>
     
    </div>
  );

  const renderContactField = () => (
    <div className="p-3  flex items-start justify-between w-full text-base  text-[#00353E] font-medium">
        <p className="">Contact Number:</p>
        <p className="">{profileData.contactNumber}</p>
    </div>
  );

  const renderEmailField = () => (
    <div className="p-3  flex items-start justify-between w-full text-base  text-[#00353E] font-medium">
        <p className="">Email: </p>
        <p className="">{profileData.emailAddress}</p>
    </div>
  );

 

  const renderAddressField = () => (
    <div className="p-3  flex items-start justify-between w-full text-base  text-[#00353E] font-medium">
      
        <p className="">Address:</p>
        <p className="">{profileData.streetAddress}</p>
     
    </div>
  );


  const renderPasswordField = () => (
    <div className="p-3  flex items-start justify-between w-full text-base  text-[#00353E] font-medium">
      
        <p className="">Address:</p>
        <p className="">**********</p>
     
    </div>
  );
  return (
    <div className="w-full mx-auto ">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Profile</h2>
        <hr className='mt-4'/>
      </div>
      
      <div className="flex flex-col items-center mb-8">
        <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4">
          {profileData.profileImage ? (
            <Image
              src={profileData.profileImage}
              alt="Profile"
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User className="w-16 h-16 text-gray-400" />
            </div>
          )}
        </div>
        <h3 className="text-lg text-gray-600">Profile Image</h3>
      </div>

      <div className="">
        {renderNameField()}
        {renderEmailField()}
        {renderContactField()}
        {renderAddressField()}
        {renderPasswordField()}
      </div>

      <div className="mt-6 flex justify-center items-center">
        <button 
          className=" bg-orange-500 text-white py-3 px-4 rounded-full hover:bg-orange-600 transition-colors"
          onClick={handleEditClick}
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default Profile;