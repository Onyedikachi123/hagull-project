'use client'

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { User, Camera, CheckCircle2, RotateCcw ,Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CaptureImage from '@/components/CaptureImage';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
interface ProfileData {
  firstName: string;
  lastName: string;
  contactNumber: string;
  emailAddress: string;
  country: string;
  state: string;
  townorcity: string;
  houseorflatNumber: string;
  streetAddress: string;
  postalCode: string;
  profileImage: string;
}



const ProfileEdit: React.FC = () => {
  const router = useRouter();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  useEffect(() => {
    const storedData = localStorage.getItem('profileData');
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      setProfileData(parsedData);
      if (parsedData.profileImage) {
        setImagePreview(parsedData.profileImage);
      }
    }
  }, []);

  const handleChange = (field: keyof ProfileData, value: string) => {
    if (profileData) {
      setProfileData({
        ...profileData,
        [field]: value
      });
    }
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        if (profileData) {
          setProfileData({
            ...profileData,
            profileImage: base64String
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCapturedImage = (imageSrc: string) => {
    setImagePreview(imageSrc);
    if (profileData) {
      setProfileData({
        ...profileData,
        profileImage: imageSrc
      });
    }
  };

  const handleSave = () => {
    if (profileData) {
      localStorage.setItem('profileData', JSON.stringify(profileData));
      router.push('/admin/profile/Profile'); 
    }
  };

  const handleCancel = () => {
    router.push('/admin/profile/Profile');
  };

  if (!profileData) {
    return <div>Loading...</div>;
  }


  const handleReset = () => {
    // Clear localStorage
    localStorage.removeItem('profileData');
    
    // Dispatch event to notify navbar of profile image removal
    const event = new CustomEvent('profileImageUpdated', { detail: null });
    window.dispatchEvent(event);
    
    // Close the reset modal
    setShowResetModal(false);
    
    // Redirect to profile creation page
    router.push('/profile');
  };
 
  return (
    <>
    <Card className="w-full mx-auto mt-8">
       <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Create Profile</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowResetModal(true)}
            className="flex items-center gap-2 text-red-500 hover:text-red-600 hover:bg-red-50"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Profile
          </Button>
        </CardHeader>
      <CardHeader>
        <CardTitle>Edit Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gray-100 mb-4">
            {imagePreview ? (
              <Image
                src={imagePreview}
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
          
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2">
              <label 
                htmlFor="imageUpload" 
                className="flex items-center gap-2 cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full"
              >
                <Upload className="w-4 h-4" />
                <span>Upload Photo</span>
              </label>
              <button
                onClick={() => setIsCameraOpen(true)}
                className="flex items-center gap-2 cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full"
              >
                <Camera className="w-4 h-4" />
                <span>Take Photo</span>
              </button>
            </div>
            <input
              id="imageUpload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
        </div>

        <CaptureImage
          isOpen={isCameraOpen}
          onClose={() => setIsCameraOpen(false)}
          setImage={handleCapturedImage}
        />


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-500">First Name</label>
            <Input
              value={profileData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">Last Name</label>
            <Input
              value={profileData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">Contact Number</label>
            <Input
              value={profileData.contactNumber}
              onChange={(e) => handleChange('contactNumber', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">Email Address</label>
            <Input
              value={profileData.emailAddress}
              onChange={(e) => handleChange('emailAddress', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">Country</label>
            <Input
              value={profileData.country}
              onChange={(e) => handleChange('country', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">State</label>
            <Input
              value={profileData.state}
              onChange={(e) => handleChange('state', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">Town/City</label>
            <Input
              value={profileData.townorcity}
              onChange={(e) => handleChange('townorcity', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">House/Flat Number</label>
            <Input
              value={profileData.houseorflatNumber}
              onChange={(e) => handleChange('houseorflatNumber', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">Street Address</label>
            <Input
              value={profileData.streetAddress}
              onChange={(e) => handleChange('streetAddress', e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-500">Postal Code</label>
            <Input
              value={profileData.postalCode}
              onChange={(e) => handleChange('postalCode', e.target.value)}
              className="font-medium"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-8 justify-end">
          <button 
            className="bg-gray-500 text-white py-2 px-6 rounded-2xl hover:bg-gray-600"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button 
            className="bg-green-500 text-white py-2 px-6 rounded-2xl hover:bg-green-600"
            onClick={handleSave}
          >
            Save Changes
          </button>
        </div>
      </CardContent>
    </Card>



  {/* Reset Confirmation Modal */}
  <Dialog open={showResetModal} onOpenChange={setShowResetModal}>
  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle className="text-red-500">Reset Profile</DialogTitle>
      <DialogDescription>
        Are you sure you want to reset your profile? This action cannot be undone and all your profile data will be deleted.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter className="flex flex-row gap-2 justify-end">
      <Button
        variant="outline"
        onClick={() => setShowResetModal(false)}
      >
        Cancel
      </Button>
      <Button
        variant="destructive"
        onClick={handleReset}
        className="flex items-center gap-2"
      >
        <RotateCcw className="w-4 h-4" />
        Reset Profile
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
</>
  );
};

export default ProfileEdit;