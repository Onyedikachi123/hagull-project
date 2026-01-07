import { z } from "zod";

export const personalInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  middleName: z.string().optional(),
  surname: z.string().min(1, "Surname is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
});

export const residentialAddressSchema = z.object({
  street: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(1, "ZIP code is required"),
  country: z.string().min(1, "Country is required"),
});

export const addressVerificationSchema = z.object({
  documentType: z.string().min(1, "Document type is required"),
  uploadedFile: z.instanceof(File, { message: "Please upload a file" }),
});

export const additionalDetailsSchema = z.object({
  documentType: z.string().min(1, "Document type is required"),
  governmentIdCountry: z.string().min(1, "Government ID country is required"),
  uploadedFile: z.instanceof(File, { message: "Please upload a file" }),
});

export const kycSchema = z.object({
  personalInfo: personalInfoSchema,
  residentialAddress: residentialAddressSchema,
  addressVerification: addressVerificationSchema,
  additionalDetails: additionalDetailsSchema,
});

export type KYCFormValues = z.infer<typeof kycSchema>;
