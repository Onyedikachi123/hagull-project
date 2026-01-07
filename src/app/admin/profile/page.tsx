'use client'

import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, FormikErrors, FieldProps } from 'formik';
import * as Yup from 'yup';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Camera, CheckCircle2 } from 'lucide-react';
import Success from '../../../../public/success.svg'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import CaptureImage from '@/components/CaptureImage';
import { PassThrough } from 'stream';

interface ProfileData extends ProfileFormValues {
  profileImage: string;
}

interface ProfileFormValues {
  fullName: string;
  userName: string;
  phoneNumber: string;
  emailAddress: string;
  dateOfBirth: string;
  password: string;
  confirmPassword: string;
  // townorcity: string;
  // houseorflatNumber: string;
  // streetAddress: string;
  // postalCode: string;
}

const ProfileEditSchema = Yup.object().shape({
  fullName: Yup.string().required('Full nameis required'),
  userName: Yup.string().required('User Name is required'),
  phoneNumber: Yup.string().required('Phone Number is required'),
  emailAddress: Yup.string().email('Invalid email').required('Email is required'),
  dateOfBirth: Yup.string().required('Date of Birth is required'),
  password: Yup.string().required('Password is required'),
  confirmPassword: Yup.string().required('Confirm Password is required'),
  // country: Yup.string().required('Country is required'),
  // state: Yup.string().required('State is required'),
  // townorcity: Yup.string().required('Town/City is required'),
  // houseorflatNumber: Yup.string().required('House/Flat Number is required'),
  // streetAddress: Yup.string().required('Street Address is required'),
  // postalCode: Yup.string().required('Postal Code is required'),
});

const Profile: React.FC = () => {
  const router = useRouter();
  const [image, setImage] = useState<string>('');
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initial values for the form
  const initialValues: ProfileFormValues = {
    fullName: '',
    userName: '',
   phoneNumber: '',
    emailAddress: '',
     dateOfBirth: '',
     password: '',
    confirmPassword: '',
    // country: '',
    // emailAddress: '',
    // country: '',
    // state: '',
    // townorcity: '',
    // houseorflatNumber: '',
    // streetAddress: '',
    // postalCode: '',
  };

 
  useEffect(() => {
    // Check if profile data exists in localStorage
    const existingProfile = localStorage.getItem('profileData');
    if (existingProfile) {
      // If profile exists, redirect to profile view page
      router.push('/admin/profile/profile');
    } else {
      // If no profile exists, allow editing
      setIsLoading(false);
    }
  }, [router]);

  // Function to handle form submission
  const handleSubmit = (values: ProfileFormValues) => {
    // Combine form values with profile image
    const profileData: ProfileData = {
      ...values,
      profileImage: image
    };

    // Store profile data in localStorage
    localStorage.setItem('profileData', JSON.stringify(profileData));

    // Show success modal
    setShowSuccessModal(true);

    // Emit an event to notify navbar of profile image change
    const event = new CustomEvent('profileImageUpdated', { detail: image });
    window.dispatchEvent(event);

   
    // Redirect after 2 seconds
    setTimeout(() => {
      setShowSuccessModal(false);
      router.push('/profile/profile');
    }, 1000);
  };

  const FormField: React.FC<{
    name: keyof ProfileFormValues;
    label: string;
    placeholder: string;
    errors: FormikErrors<ProfileFormValues>;
    touched: { [key: string]: boolean };
  }> = ({ name, label, placeholder, errors, touched }) => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Field name={name}>
        {({ field }: FieldProps) => (
          <Input
            type="text"
            id={name}
            placeholder={placeholder}
            className={touched[name] && errors[name] ? 'border-red-500' : ''}
            {...field}
          />
        )}
      </Field>
      {touched[name] && errors[name] && (
        <p className="text-sm text-red-500">{errors[name]}</p>
      )}
    </div>
  );

  // Show loading state or redirect
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <>
      <Card className="w-full mx-auto">

     

        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <Formik
            initialValues={initialValues}
            validationSchema={ProfileEditSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched }) => (
              <Form className="space-y-6">
                {/* Rest of your form content remains the same */}
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gray-100">
                    {image ? (
                      <Image
                        src={image}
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

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsCameraOpen(true)}
                    className="flex items-center gap-2"
                  >
                    <Camera className="w-4 h-4" />
                    Change Image
                  </Button>
                </div>

                
                  {/* Form fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  name="fullName"
                  label="Full Name"
                  placeholder="Enter your full name as it appears on official documents"
                  errors={errors}
                  touched={touched}
                />
                <FormField
                  name="userName"
                  label="UserName"
                  placeholder="Use only lowercaseletters, no space or special characters e.g 'johnsmith'"
                  errors={errors}
                  touched={touched}
                />
                <FormField
                  name="phoneNumber"
                  label="Phone Number"
                  placeholder="Include your country code e.g +234 for Nigeria"
                  errors={errors}
                  touched={touched}
                />
                 <FormField
                  name="dateOfBirth"
                  label="Date of Birth"
                  placeholder="22 - 05 -1984"
                  errors={errors}
                  touched={touched}
                />
             

                {/* <FormField
                  name="houseorflatNumber"
                  label="House/Flat Number"
                  placeholder="Enter house or flat number"
                  errors={errors}
                  touched={touched}
                /> */}
                {/* <FormField
                  name="streetAddress"
                  label="Street Address"
                  placeholder="Enter street address"
                  errors={errors}
                  touched={touched}
                /> */}
                {/* <FormField
                  name="postalCode"
                  label="Postal/Zip Code"
                  placeholder="Enter postal code"
                  errors={errors}
                  touched={touched}
                /> */}
              </div>
                <hr className="" />

                <div className="">
                <h2>Contact Email</h2>
                <p className="">Enter a valid emil for verification purpose</p>
                <div className="flex justify-between">
                <FormField
                  name="emailAddress"
                  label="Email Address"
                  placeholder="Enter email address"
                  errors={errors}
                  touched={touched}
                />
                <button className="">Add another email</button>
                </div>

              
                </div>
                <hr className="" />
              <div>
<h2 className="">Password</h2>
<p className="">8+characters, at least one upperase letter, one number, and one</p>
<p className="">special character,</p>
            
               
               <div className="flex  gap-5">
               <FormField
                  name="password"
                  label="Enter password"
                  placeholder="e.g, Hagull2024@"
                  errors={errors}
                  touched={touched}
                />
                <FormField
                  name="confirmPassword"
                  label="Confirm Password"
                  placeholder="Re-enter your password to confirm"
                  errors={errors}
                  touched={touched}
                />
               

               </div>
           
                  <p className=""> Enable Two-Factor Authentication</p>
                  <input type="checkbox" className="" />
             <hr className=''/>
             <div className=''>
              <h3 className="">Notification preference</h3>
              <p className="">Transaction notification</p>
              <input type="text" className="" placeholder='select'/>
                <div className="mt-10">
                  
                
                  <div className="flex ">
                    <p className="">Platforms alerts</p>
                    <input type="checkbox" className="" />
                  </div>

                    <div className="flex">
                <p className="">Newsletter subscription</p>
                
                    <input type="checkbox" className="" />
                    </div>
<div className="">
  
  <p className="">Timezone & Display Settings</p>
  <input type="text"
  placeholder='Set your preffered timezone for accurate transaction times'
  />
</div>
    
                </div>
             </div>
            


              


              </div>

                
              

                <Button type="submit" className="w-40 flex justify-end">
                  Save Changes
                </Button>
              </Form>
            )}
          </Formik>

          <CaptureImage
            isOpen={isCameraOpen}
            onClose={() => setIsCameraOpen(false)}
            setImage={setImage}
          />
        </CardContent>
      </Card>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="sm:max-w-md bg-[#F9D8B2]">
          <DialogHeader>
            <DialogTitle className="flex justify-center items-center gap-2 py-12 px-24">
             <Image src={Success} alt="Success" width={100} height={100}/>
            </DialogTitle>
          </DialogHeader>
          <div className="text-center text-6xl font-medium py-4">
            <p>successfully</p>

          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Profile;