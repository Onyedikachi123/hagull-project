"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/validation/registerSchema";
import { useUserStore } from "../../../store/userStore";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import type { RegisterFormValues } from "@/types";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
   const { setUser, setUserRole } = useUserStore();
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },

  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
defaultValues: { signupProvider: "local" },
  });

  // Watch the user_type field to get the selected role

const onSubmit = async (data: RegisterFormValues) => {
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Registration failed");

      // Store user info in zustand (Here)
      setUser(result.user, result.accessToken, data.user_type);

      // Store email & role for OTP verification in localStorage (Here)
      localStorage.setItem("registered_email", data.email);
      localStorage.setItem("registered_user_role", data.user_type);

      // Trigger OTP immediately
      await fetch(`${API_URL}/api/v1/auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email }),
      });

      toast.success("Registration successful! OTP sent to your email.");
      router.push("/verifyOTP");
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";
      toast.error(errorMessage);
    }
  };


  return (
    <div className="min-h-screen flex flex-col md:flex-row relative">
      {/* ✅ Logo top-left */}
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

      {/* ✅ Left: Registration Form */}
      <div className="md:basis-7/12 flex items-center justify-center bg-white px-6 py-12">
        <div className="max-w-md w-full space-y-6">
          <h3 className="text-xl font-bold text-center text-gray-900">
            Create your <span className="text-[#0197B2]">Hagull</span> account
          </h3>

          {/* Google Sign Up */}
          <div className="text-center">
            <button className="w-full border border-gray-300 px-4 py-2 flex items-center justify-center gap-2 hover:bg-[#6c757d] hover:text-white rounded-md cursor-pointer">
              <img
                src="https://img.icons8.com/color/16/google-logo.png"
                alt="Google"
              />
              Sign up with Google
            </button>
          </div>

          <p className="text-center font-bold text-sm">OR</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                {...register("email")}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2 focus:outline-none"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700">
                Create password <span className="text-red-500">*</span>
              </label>
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2"
                placeholder="Enter your password"
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-9 right-3 cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700">
                Confirm password <span className="text-red-500">*</span>
              </label>
              <input
                {...register("confirm_password")}
                type={showConfirmPassword ? "text" : "password"}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2"
                placeholder="Confirm your password"
              />
              <div
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute top-9 right-3 cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
              {errors.confirm_password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirm_password.message}
                </p>
              )}
            </div>

            {/* Account Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Account Type <span className="text-red-500">*</span>
              </label>
              <select
                {...register("user_type")}
                className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2"
              >
                <option value="">Select account type</option>
                <option value="customer">Customer</option>
                <option value="vendor">Vendor</option>
              </select>
              {errors.user_type && (
                <p className="text-red-500 text-sm">
                  {errors.user_type.message}
                </p>
              )}
            </div>

            {/* Hidden Signup Provider */}
            <input
              type="hidden"
              {...register("signupProvider")}
              value="local"
            />

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2 px-4 rounded-md text-white font-semibold bg-[#0197B2] cursor-pointer mt-5"
            >
              {isSubmitting ? "Registering..." : "Register"}
            </button>
          </form>

          <p className="text-sm text-center">
            Already have an account?{" "}
            <a href="/login" className="text-[#0197B2] font-medium">
              Login
            </a>
          </p>
        </div>
      </div>

      {/* ✅ Right: Branding Section */}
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
};

export default Register;