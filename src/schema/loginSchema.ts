import { z } from "zod";

export const loginSchema = z.object({
  email: z.email({message:"Provide a valid email address"})
    .min(1, { message: "Email is required" })
    .trim(),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" }),
});

export type LoginInput = z.infer<typeof loginSchema>;
