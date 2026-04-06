import { z } from "zod";

export const LoginSchema = z
  .object({
    username: z.string().min(3),
    password: z.string().min(5).max(32),
  })
  .strict();
export const ChangePasswordSchema = z
  .object({
    oldpassword: z.string().min(5).max(32),
    newpassword: z.string().min(5).max(32),
  })
  .strict();

//!Contact
export const ContactPost = z.object({
  fullName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(1),
  message: z.string().min(1),
});
