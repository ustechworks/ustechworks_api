import {
  ChangePasswordSchema,
  ContactPost,
  LoginSchema,
} from "../Schema/User.Schema";
import { z } from "zod";

export type LoginSchema = z.infer<typeof LoginSchema>;
export type ChangePasswordSchema = z.infer<typeof ChangePasswordSchema>;

//!Contact
export type ContactPostSchema = z.infer<typeof ContactPost>;
