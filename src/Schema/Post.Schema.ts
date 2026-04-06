import { z } from "zod";

//!Global
export const IdSchema = z
  .object({
    id: z.string().min(8),
  })
  .strict();

//!Blog
export const BlogPostSchema = z.object({
  author: z.string(),
  title: z.string(),
  description: z.string(),
  readTime: z.string(),
});
export const BlogPutSchema = BlogPostSchema.extend({
  isFeatured: z.preprocess((e: any) => {
    console.log(e, typeof e);

    if (typeof e == "boolean") return e;
    return e.toLowerCase() === "true";
  }, z.boolean()),
});
export const BlogIdSchema = z.object({
  _id: z.string(),
});

//!Project
export const ProjectPostSchema = z.object({
  name: z.string(),
  url: z.string(),
  category: z.string(),
  country: z.string().nullable().optional(),
});
export const ProjectPutSchema = ProjectPostSchema.extend({
  isFeatured: z.preprocess((e: any) => {
    if (typeof e == "boolean") return e;
    return e.toLowerCase() == "true";
  }, z.boolean()),
});
export const ProjectIdSchema = z.object({
  _id: z.string(),
});
