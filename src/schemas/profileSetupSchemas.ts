// src/schemas/profileSetupSchemas.ts
import { z } from "zod";

// Personal Information Schema
export const personalInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  middleName: z.string().optional(),
  surname: z.string().min(1, "Surname is required"),
//   email: z
//     .string()
//     .min(1, "Email is required")
//     .email("Please enter a valid email address")
//     .regex(
//       /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
//       "Email must contain @ and a valid domain (e.g., .com)"
//     ),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      const minAge = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
      return selectedDate <= minAge;
    }, "You must be at least 18 years old")
    .refine((date) => {
      const selectedDate = new Date(date);
      const minDate = new Date(1900, 0, 1);
      return selectedDate >= minDate;
    }, "Please enter a valid date"),
     verificationData: z.object({
    inquiryId: z.string(),
    status: z.string(),
    fields: z.record(z.string(), z.any()),
    completedAt: z.string(),
  }).optional(),
});

// Residential Address Schema
export const residentialAddressSchema = z.object({
  country: z.string().min(1, "Country is required"),
  city: z.string().min(1, "City is required"),
  address: z.string().min(1, "Full address is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(1, "Postal code is required"),
});

// Address Verification Schema (Identity verification step)
// export const addressVerificationSchema = z.object({
//   documentType: z.enum(["utility_bill", "local_passport", "certificate_of_operation", "bank_statement"]),
//   documentFile: z.instanceof(File).optional(),
//   governmentCountry: z.string().min(1, "Government ID country is required"),
// });
// Update addressVerificationSchema in your schemas
export const addressVerificationSchema = z.object({
  documentType: z.enum(["utility_bill", "bank_statement", "lease_agreement", "verified_by_persona"]),
  documentFile: z.any().optional(),
  governmentCountry: z.string().min(1, "Please select a country"),
  verificationData: z.object({
    inquiryId: z.string(),
    status: z.string(),
    verifiedAddress: z.string().optional(),
    verifiedName: z.string().optional(),
    verifiedDOB: z.string().optional(),
  }).optional(),
});

// Simple Address Verification Schema
export const simpleAddressVerificationSchema = z.object({
  documentType: z.enum(["utility_bill", "bank_statement", "government_document", "rental_agreement"]),
  documentFile: z.instanceof(File).optional(),
   verificationData: z.object({
    inquiryId: z.string(),
    status: z.string(),
    fields: z.record(z.string(), z.any()),
    completedAt: z.string(),
  }).optional(),
});

// Certificate Schema
export const certificateSchema = z.object({
  documentType: z.enum(["certificate_of_operation", "business_registration", "tax_certificate", "incorporation_certificate"]),
  documentFile: z.instanceof(File).optional(),
  verificationData: z.object({
    inquiryId: z.string(),
    status: z.string(),
    fields: z.record(z.string(), z.any()),
    completedAt: z.string(),
  }).optional(),

});

// Face Recognition Schema (just tracks completion)
export const faceRecognitionSchema = z.object({
  completed: z.boolean(),
  verificationData: z.object({
    inquiryId: z.string(),
    status: z.string(),
    fields: z.record(z.string(), z.any()),
    completedAt: z.string(),
  }).optional(),
});

// Combined Schema for all steps
export const profileSetupSchema = z.object({
  personalInfo: personalInfoSchema,
  residentialAddress: residentialAddressSchema,
  addressVerification: addressVerificationSchema,
  simpleAddressVerification: simpleAddressVerificationSchema,
  certificate: certificateSchema,
  faceRecognition: faceRecognitionSchema,
});

export type ProfileSetupFormData = z.infer<typeof profileSetupSchema>;