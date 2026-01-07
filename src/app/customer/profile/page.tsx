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
import { User, Camera, CheckCircle2, PhoneIcon } from "lucide-react";
import Success from "../../../../public/success.svg";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import CaptureImage from "@/components/CaptureImage";
import { FormControl, SelectBox } from "@/components/ui/FormInput";
import { MainButton } from "@/components/ui/MainButton";

interface ProfileData extends ProfileFormValues {
  profileImage: string;
}

interface ProfileFormValues {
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
}

const ProfileEditSchema = Yup.object().shape({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  contactNumber: Yup.string().required("Contact Number is required"),
  emailAddress: Yup.string()
    .email("Invalid email")
    .required("Email is required"),
  country: Yup.string().required("Country is required"),
  state: Yup.string().required("State is required"),
  townorcity: Yup.string().required("Town/City is required"),
  houseorflatNumber: Yup.string().required("House/Flat Number is required"),
  streetAddress: Yup.string().required("Street Address is required"),
  postalCode: Yup.string().required("Postal Code is required"),
});

const Profile: React.FC = () => {
  const router = useRouter();
  const [image, setImage] = useState<string>("");
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initial values for the form
  const initialValues: ProfileFormValues = {
    firstName: "",
    lastName: "",
    contactNumber: "",
    emailAddress: "",
    country: "",
    state: "",
    townorcity: "",
    houseorflatNumber: "",
    streetAddress: "",
    postalCode: "",
  };

  useEffect(() => {
    // Check if profile data exists in localStorage
    const existingProfile = localStorage.getItem("profileData");
    if (existingProfile) {
      // If profile exists, redirect to profile view page
      router.push("/vendor/profile/Profile");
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
      profileImage: image,
    };

    // Store profile data in localStorage
    localStorage.setItem("profileData", JSON.stringify(profileData));

    // Show success modal
    setShowSuccessModal(true);

    // Emit an event to notify navbar of profile image change
    const event = new CustomEvent("profileImageUpdated", { detail: image });
    window.dispatchEvent(event);

    // Redirect after 2 seconds
    setTimeout(() => {
      setShowSuccessModal(false);
      router.push("/profile/Profile");
    }, 100000);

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
            className={touched[name] && errors[name] ? "border-red-500" : ""}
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
        <CardHeader className="border-b pb-3 mb-5">
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <Formik
            initialValues={initialValues}
            validationSchema={ProfileEditSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched }) => (
              <Form className="space-y-10">
                {/* Rest of your form content remains the same */}
                <div className="flex flex-col items-center space-y-3">
                  <span>Avatar </span>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormControl
                    label={{
                      exist: true,
                      text: "First Name",
                      id: "firstName",
                    }}
                    placeholder="Enter first name"
                  />
                  <FormControl
                    label={{
                      exist: true,
                      text: "Last Name",
                      id: "lastName",
                    }}
                    placeholder="Enter last name"
                  />
                  <FormControl
                    type="tel"
                    label={{
                      exist: true,
                      text: "Contact Number",
                      id: "contactNumber",
                    }}
                    placeholder="Enter contact number"
                  />
                  <FormControl
                    type="email"
                    label={{
                      exist: true,
                      text: "Email Address",
                      id: "emailAddress",
                    }}
                    placeholder="Enter email address"
                  />
                  <SelectBox
                    label="Country"
                    placeholder="Enter your country"
                    options={["Nigeria", "USA", "Canada", "UK", "India"]}
                  />
                  <SelectBox
                    label="State"
                    placeholder="Enter your state"
                    options={["Lagos", "Ogun", "Oyo", "Jos", "Abuja"]}
                  />
                  <FormControl
                    type="text"
                    label={{
                      exist: true,
                      text: "Town/City",
                      id: "towncity",
                    }}
                    placeholder="Enter your town"
                  />
                  <FormControl
                    type="text"
                    label={{
                      exist: true,
                      text: "House/Flat Number",
                      id: "houseorflatNumber",
                    }}
                    placeholder="Enter house or flat number"
                  />
                  <FormControl
                    label={{
                      exist: true,
                      text: "Street Address",
                      id: "streetAddress",
                    }}
                    placeholder="Enter street address"
                  />
                  <FormControl
                    type="text"
                    label={{
                      exist: true,
                      text: "Postal/Zip Code",
                      id: "postalCode",
                    }}
                    placeholder="Enter postal code"
                  />
                </div>

                <MainButton
                  text="Submit"
                  onClick={() => console.log("Clicked")}
                />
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
              <Image src={Success} alt="Success" width={100} height={100} />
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