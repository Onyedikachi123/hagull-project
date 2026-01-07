export interface PersonalInfo {
  firstName: string;
  middleName?: string;
  surname: string;
  dateOfBirth: string;
}

export interface ResidentialAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface AddressVerification {
  documentType: string;
  uploadedFile: File ;
}

export interface AdditionalDetails {
  documentType: string;
  governmentIdCountry: string;
  uploadedFile: File ;
}

export interface KYCFormValues {
  personalInfo: PersonalInfo;
  residentialAddress: ResidentialAddress;
  addressVerification: AddressVerification;
  additionalDetails: AdditionalDetails;
}