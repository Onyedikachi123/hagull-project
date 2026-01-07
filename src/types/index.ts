export interface VendorCard {
  vendorName: string;
  image: string;
  pricePercentage: string;
  minQuatity: string;
  maxQuatity: string;
  sellingPrice: string;
}

export interface VendorFilterState {
  searchQuery: string;
  selectedCurrency: string;
}

export interface RegisterFormValues {
  email: string;
  password: string;
  confirm_password: string;
  user_type: "vendor" | "customer";
  signupProvider: "local" | "google";
}

export interface User {
  id: string;
  email: string;
  // user_type: string;
  signupProvider: string;
  username: string;
  firstName: string | null;
  middleName: string | null;
  surname: string | null;
  dateOfBirth: string | null;
  country: string | null;
  state: string | null;
  city: string | null;
  zipCode: string | null;
  address: string | null;
  isActive: boolean;
  identityVerified: boolean;
  isAddressVerified: boolean;
  isEmailVerified: boolean;

  first_name: string;
  middle_name?: string;
  last_name: string;
  dob?: string;
  user_type: 'vendor' | 'customer' | 'admin';

  role:string
  profileImage?: string;
}

export interface RegisterResponse {
  status: string;
  message: string;
  accessToken: string;
  data: User;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginResponse {
  data: any;
  message: string;
  status: string;
  accessToken: string;
  user: User;
}

export interface HomeProps {
  searchParams: { [key: string]: string | string[] | undefined };
}
export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  status: string;
  message: string;
}
export type UserRole = 'vendor' | 'customer' | 'admin' | null;
