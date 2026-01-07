import { z } from "zod";

export const resetPasswordSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(12, { message: "Password must be at least 12 characters" }),
  confirmPassword: z.string().min(12, { message: "Password must be at least 12 characters" }),
  token: z.string().min(1, { message: "Reset token is required" })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
});