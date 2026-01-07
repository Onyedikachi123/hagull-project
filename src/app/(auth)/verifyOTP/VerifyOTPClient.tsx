"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { otpSchema } from "../../../lib/validation/otpSchema";
import { useUserStore, UserState } from "@/store/userStore";
import Image from "next/image";

const VerifyOTPClient = () => {
    const [timer, setTimer] = useState(600);
    const [code, setCode] = useState(Array(6).fill(""));
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);
    const [canResend, setCanResend] = useState(false);
    const [email, setEmail] = useState("");
    const [isMounted, setIsMounted] = useState(false);
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const router = useRouter();

    // Get email from Zustand store (hooks must be called unconditionally)
    const userEmail = useUserStore((state: UserState) => state.user?.email);
    const accessToken = useUserStore((state: UserState) => state.accessToken);

    // ✅ Set mounted state first
    useEffect(() => {
        setIsMounted(true);
    }, []);

    // ✅ Only access localStorage on the client side after mount
    useEffect(() => {
        if (isMounted && typeof window !== "undefined") {
            const storedEmail = localStorage.getItem("registered_email");
            setEmail(userEmail || storedEmail || "");
        }
    }, [isMounted, userEmail]);

    const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev: number) => {
                const newTime = prev > 0 ? prev - 1 : 0;
                // Enable resend when timer reaches 0
                if (newTime === 0) {
                    setCanResend(true);
                }
                return newTime;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleInputChange = (index: number, value: string) => {
        if (/^\d$/.test(value) || value === "") {
            const newCode = [...code];
            newCode[index] = value;
            setCode(newCode);
            if (value && index < 5) {
                inputRefs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const formatTime = () => {
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
            2,
            "0"
        )}`;
    };

    const isCodeComplete = code.every((digit) => digit !== "");
    const otp = code.join("");

    const handleVerify = async () => {
        if (!email) return toast.error("Email is missing");

        const parsed = otpSchema.safeParse({ email, otp });
        if (!parsed.success) {
            toast.error(parsed.error.issues[0].message);
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/v1/auth/verify-otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify(parsed.data),
            });

            if (!res.ok) throw new Error("Invalid or expired OTP");

            toast.success("OTP verified successfully");

            // 👇 You can redirect to dashboard or KYC page
            setTimeout(() => router.push("/login"), 1000);
        } catch (err: unknown) {
            let message = "Verification failed";
            if (err instanceof Error) message = err.message;
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        if (!email) return toast.error("Email is missing");
        if (!canResend) return toast.error("Please wait before requesting a new code");

        setResending(true);
        try {
            const res = await fetch(`${API_URL}/api/v1/auth/resend-otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify({ email }),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || "Failed to resend OTP");
            }

            toast.success("Verification code sent successfully");
            // Reset timer and state
            setTimer(600);
            setCanResend(false);
            setCode(Array(6).fill(""));
            inputRefs.current[0]?.focus();
        } catch (err: unknown) {
            let message = "Failed to resend verification code";
            if (err instanceof Error) message = err.message;
            toast.error(message);
        } finally {
            setResending(false);
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        const paste = e.clipboardData.getData("text").slice(0, 6);
        if (/^\d{6}$/.test(paste)) {
            const newCode = paste.split("");
            setCode(newCode);
            inputRefs.current[5]?.focus();
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Section */}
            <div className="w-3/4 px-10 py-6">
                <Link href="/">
                    <Image
                        src="/logo.png"
                        alt="Hagull Logo"
                        width={100}
                        height={30}
                        className="mb-6 cursor-pointer"
                    />
                </Link>
                <div className="flex items-center justify-center">
                    <div className="py-48 px-20 max-h-screen overflow-y-auto text-center">
                        <h3 className="text-xl font-bold mb-6">
                            Verify the authentication code sent to your email
                        </h3>

                        <div className="flex justify-center gap-3 mb-4">
                            {code.map((digit: string, index: number) => (
                                <motion.input
                                    key={index}
                                    ref={(el: HTMLInputElement | null) => {
                                        inputRefs.current[index] = el;
                                    }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(index, e.target.value)}
                                    onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(e, index)}
                                    onPaste={handlePaste} // ✅ added
                                    className="w-12 h-12 border border-gray-300 rounded-md text-center text-xl focus:outline-none focus:border-[#0197B2] transition"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1, duration: 0.4 }}
                                />
                            ))}
                        </div>

                        <p className="text-sm text-gray-600 mb-6">
                            Time remaining{" "}
                            <span className="text-[#0197B2] font-semibold">
                                {formatTime()}
                            </span>
                        </p>

                        <button
                            onClick={handleVerify}
                            className={`${isCodeComplete && !loading
                                ? "bg-[#0197B2] hover:bg-[#017b91]"
                                : "bg-gray-300 cursor-not-allowed"
                                } text-white px-6 py-3 rounded-md w-full mb-4 transition`}
                            disabled={!isCodeComplete || loading}
                        >
                            {loading ? "Verifying..." : "Authenticate"}
                        </button>


                        <p className="text-sm text-gray-600">
                            Didn&apos;t get a code?{" "}
                            <button
                                onClick={handleResendOTP}
                                className={`${canResend && !resending
                                    ? "text-[#0197B2] hover:underline cursor-pointer"
                                    : "text-gray-400 cursor-not-allowed"
                                    } transition`}
                                disabled={!canResend || resending}
                            >
                                {resending ? "Sending..." : "Resend verification code"}
                            </button>
                        </p>


                        {/* <p className="text-sm text-gray-600">
              Didn't get a code?{" "}
              <a href="#" className="text-[#0197B2] hover:underline">
                Resend verification code
              </a>
            </p> */}
                    </div>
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
                    Please confirm the validity of your email address
                </h1>
            </div>

            <p className="absolute bottom-4 left-6 text-xs text-red-500 font-bold">
                <a href="#" className="hover:underline">
                    Still need help?
                </a>
            </p>
        </div>
    );
};

export default VerifyOTPClient;
