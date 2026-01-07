
// import { z } from "zod";

// export const loginSchema = z.object({
//   email: z.string().email("Invalid email").min(1, "Email is required"),
//   password: z.string().min(1, "Password is required"),
// });

import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(12, { message: "Password must be at least 12 characters" }), // kachi: backend requires 12 chars
});
