"use client";
import { useFormContext, Controller } from "react-hook-form";
import { ProfileSetupFormData } from "@/schemas/profileSetupSchemas";

const PersonalInfoStep = () => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProfileSetupFormData>();

  return (
    <div>
      <h1 className="text-4xl text-center text-[#00353E]  mb-10 mt-10 md:mt-20">Personal Information</h1>
      
      <div className="space-y-6">
        <div>
          <h2 className="text-base text-[#00353E]  mb-3">First name</h2>
          <div className="space-y-2">
            <input
              {...register("personalInfo.firstName")}
              placeholder="Enter first name"
              className="w-full p-2 border rounded"
            />
            {errors.personalInfo?.firstName && (
              <p className="text-red-500 text-sm">
                {errors.personalInfo.firstName.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-base text-[#00353E]  mb-3">Middle Name</h2>
          <input
            {...register("personalInfo.middleName")}
            placeholder="Enter middle name"
            className="w-full p-2 border rounded"
          />
          {errors.personalInfo?.middleName && (
            <p className="text-red-500 text-sm">
              {errors.personalInfo.middleName.message}
            </p>
          )}
        </div>

        <div>
          <h2 className="text-base text-[#00353E]  mb-3">Surname</h2>
          <input
            {...register("personalInfo.surname")}
            placeholder="Enter surname"
            className="w-full p-2 border rounded"
          />
          {errors.personalInfo?.surname && (
            <p className="text-red-500 text-sm">
              {errors.personalInfo.surname.message}
            </p>
          )}
        </div>

        

        <div>
          <h2 className="text-base text-[#00353E]  mb-3">Date of birth</h2>
          <Controller
            name="personalInfo.dateOfBirth"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="date"
                className="w-full p-2 border rounded"
                max={new Date().toISOString().split('T')[0]} 
              />
            )}
          />
          {errors.personalInfo?.dateOfBirth && (
            <p className="text-red-500 text-sm">
              {errors.personalInfo.dateOfBirth.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoStep;