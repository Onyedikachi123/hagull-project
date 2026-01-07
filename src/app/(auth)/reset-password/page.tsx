"use client";

import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import { resetPasswordSchema } from "@/lib/validation/resetPassword";


export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({ 
    email: "",
    password: "", 
    confirmPassword: "",
    token: "" 
  });
  const [errors, setErrors] = useState<{ 
    email?: string;
    password?: string; 
    confirmPassword?: string; 
    general?: string 
  }>({});
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { user } = useUserStore();
  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  // Get reset token from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      setFormData(prev => ({ ...prev, token }));
    } else {
      // Redirect to forgot password if no token
      router.push('/forgot-password');
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const parsed = resetPasswordSchema.safeParse(formData);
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
      const res = await fetch(`${API_URL}/api/v1/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: parsed.data.email,
          password: parsed.data.password,
          confirm_password: parsed.data.confirmPassword,
          token: parsed.data.token
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to reset password");
      }

      toast.success("Password reset successful! Please login with your new password.");
      setTimeout(() => router.push("/kyc"), 2000);
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
      setErrors({ general: error.message || "Something went wrong" });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative">
      {/* Logo */}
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
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900">Reset Password</h3>
            <p className="text-sm text-gray-600 mt-2">
              Enter your new password below
            </p>
          </div>

          {/* General Error */}
          {errors.general && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3">
              <p className="text-red-600 text-sm">{errors.general}</p>
            </div>
          )}

          {/* Reset Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email address"
                required
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* New Password */}
            <div className="relative">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                New Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your new password"
                required
              />
              <div
                className="absolute right-3 top-[38px] cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                Confirm New Password <span className="text-red-500">*</span>
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Confirm your new password"
                required
              />
              <div
                className="absolute right-3 top-[38px] cursor-pointer"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 px-4 rounded-md text-white font-semibold ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#0197B2] hover:bg-[#017a91]"
              }`}
            >
              {loading ? "Resetting Password..." : "Reset Password"}
            </button>
          </form>

          {/* Back to Login */}
          <p className="text-sm text-center">
            Remember your password?{" "}
            <Link href="/login" className="text-[#0197B2] font-medium hover:underline">
              Back to Login
            </Link>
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