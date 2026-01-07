"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import { loginSchema } from "../../../lib/validation/loginSchema";
import type { LoginResponse } from "../../../types/index";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const {  setUser } = useUserStore();
  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // All users should go to KYC first, regardless of their status
  // KYC component will handle the role-based redirection via skip or completion
  const getRedirectPath = () => {
    return '/kyc';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const parsed = loginSchema.safeParse(formData);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data: LoginResponse = await res.json();

      // Check if the response indicates an error
      if (data.status !== "success" || !res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Check if we have the required data
      if (!data.data || !data.accessToken) {
        throw new Error("Login failed - missing user data");
      }

      // Determine user role from user_type
      let userRole: 'vendor' | 'customer' | 'admin' = 'customer'; 
      
      if (data.data.user_type) {
        userRole = data.data.user_type;
      }

      // Note: Removing the isActive check since you want users to proceed to KYC
      // The KYC process might be what activates the account
      
      // Store user data with role
      setUser(data.data, data.accessToken, userRole);
      
      toast.success(data.message || "Login successful");
      
      const redirectPath = getRedirectPath();
      console.log('Redirecting to:', redirectPath, 'User role:', userRole);
      
      setTimeout(() => router.push(redirectPath), 1000);

    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message || "Something went wrong");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
      setErrors({}); // Clear errors on submit
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative">
      {/* ✅ Logo */}
      <div className="absolute top-6 left-6 z-10">
        <Link href="/">
          <img
            src="/logo.png"
            alt="Hagull Logo"
            width={100}
            height={30}
            className="cursor-pointer"
          />
        </Link>
      </div>

      {/* Left Section */}
      <div className="md:basis-7/12 flex items-center justify-center bg-white px-6 py-12">
        <div className="max-w-md w-full space-y-6">
          <h3 className="text-xl font-bold text-center text-gray-900">Login</h3>

          {/* Google Button */}
          <div className="text-center mb-4">
            <button className="w-full border border-gray-300 px-4 py-2 flex items-center justify-center gap-2 hover:bg-[#6c757d] hover:text-white rounded-md cursor-pointer">
              <img
                src="https://img.icons8.com/color/16/google-logo.png"
                alt="Google Logo"
              />
              Login with Google
            </button>
          </div>

          <p className="text-center my-2 font-semibold text-sm">OR</p>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="relative">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
              />
              <div
                className="absolute right-3 top-[38px] cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Forgot Password */}
            <div className="text-right text-sm">
              <Link href="/forgotPassword" className="text-[#0197B2] hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 px-4 rounded-md text-white font-semibold ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#0197B2]"
              }`}
            >
              {loading ? "Logging in..." : "Continue"}
            </button>
          </form>

          {/* Register */}
          <p className="text-sm text-center">
            Don&apos;t have an account yet?{" "}
            <a href="/register" className="text-[#0197B2] font-medium">
              Register
            </a>
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div
        className="hidden md:flex md:basis-5/12 items-center justify-center bg-gradient-to-br from-[#1A7B94] to-[#0E2F3E] p-8"
        style={{
          backgroundImage: `url('/background-image-placeholder.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
        }}
      >
        <h1 className="text-2xl font-bold text-center px-4 leading-[35px] text-white">
          Unlock the World of Currency Exchange, Connect, Trade, and Hagull.
        </h1>
      </div>
    </div>
  );
}