import Cookies from "js-cookie";

export const AUTH_COOKIE_NAME = "hagull_auth_token";
export const ROLE_COOKIE_NAME = "hagull_user_role";
export const KYC_COOKIE_NAME = "hagull_kyc_verified";

export const setAuthCookies = (token: string, role: string, isVerified: boolean) => {
  const options = {
    expires: 7, // 7 days
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
  };

  Cookies.set(AUTH_COOKIE_NAME, token, options);
  Cookies.set(ROLE_COOKIE_NAME, role, options);
  Cookies.set(KYC_COOKIE_NAME, String(isVerified), options);
};

export const removeAuthCookies = () => {
  Cookies.remove(AUTH_COOKIE_NAME);
  Cookies.remove(ROLE_COOKIE_NAME);
  Cookies.remove(KYC_COOKIE_NAME);
};

export const getAuthCookie = () => {
  return Cookies.get(AUTH_COOKIE_NAME);
};

