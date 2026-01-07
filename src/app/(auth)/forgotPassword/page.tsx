"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";
import { toast } from "react-toastify";
import Link from "next/link";

import type {
  ForgotPasswordRequest,
  ForgotPasswordResponse,
} from "../../../types";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function ForgotPasswordPage() {
  const user = useUserStore((state) => state.user);
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/v1/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email } as ForgotPasswordRequest),
      });

      const data: ForgotPasswordResponse = await res.json();

      if (res.ok) {
        toast.success(
          data.message || "Password reset email sent successfully."
        );
        setSubmitted(true);
      } else {
        toast.error(data.message || "Failed to send password reset email.");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative">
      {/* ✅ Logo at top-left */}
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

      {/* Left Section - 7/12 */}
      <div className="md:basis-7/12 flex items-center justify-center bg-white px-6 py-12">
        <div className="max-w-md w-full space-y-6">
          <h3 className="text-xl font-bold text-center text-gray-900">
            Forgot your <span className="text-[#0197B2]">Hagull</span> password?
          </h3>
          <p className="text-center text-sm text-gray-600">
            Simply input the email address you used to register, and we will
            send you a link to reset your password.
          </p>

          {submitted ? (
            // ✅ Show confirmation message after successful submission
            <div className="text-center text-green-600 font-semibold">
              A password reset link has been sent to your email.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  E-mail address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1 block w-full rounded-md border border-[#0197B2] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0197B2]"
                  disabled={loading}
                />
              </div>
              <button
                type="submit"
                disabled={!email || loading}
                className={`w-full py-2 px-4 rounded-md text-white font-semibold mt-5 ${
                  email && !loading
                    ? "bg-[#0197B2]"
                    : "bg-gray-300 cursor-not-allowed"
                }`}
              >
                {loading ? "Sending...." : "Continue"}
              </button>
            </form>
          )}

          <p className="text-sm text-center">
            Remembered your password?{" "}
            <a href="/login" className="text-[#0197B2] font-medium">
              Login
            </a>
          </p>
        </div>
      </div>

      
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

     
      <p className="absolute bottom-4 left-6 text-xs text-red-500">
        <a href="#" className="hover:underline">
          Still need help?
        </a>
      </p>
    </div>
  );
}
