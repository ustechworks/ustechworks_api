import {
  BlogIdSchema,
  BlogPostSchema,
  BlogPutSchema,
  ProjectIdSchema,
  ProjectPostSchema,
  ProjectPutSchema,
} from "../Schema/Post.Schema";
import { z } from "zod";

//!Blog
export type BlogPostSchema = z.infer<typeof BlogPostSchema>;
export type BlogPutSchema = z.infer<typeof BlogPutSchema>;
export type BlogIdSchema = z.infer<typeof BlogIdSchema>;

//!Project
export type ProjectPostSchema = z.infer<typeof ProjectPostSchema>;
export type ProjectPutSchema = z.infer<typeof ProjectPutSchema>;
export type ProjectIdSchema = z.infer<typeof ProjectIdSchema>;
