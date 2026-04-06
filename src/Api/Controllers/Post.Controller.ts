import { NextFunction, Request, Response } from "express";
import Unsync from "../../Utils/Unsync";
import PostService from "../../Services/Post.Service";
import {
  BlogIdSchema,
  BlogPostSchema,
  BlogPutSchema,
  ProjectIdSchema,
  ProjectPostSchema,
  ProjectPutSchema,
} from "../../Types/Post";
import { IdSchema } from "../../Types/Global";
import Authenticate from "../../Utils/Authenticate";

const postService = new PostService();

//!Blog
export const PostBlog = async (
  req: Request<{}, {}, BlogPostSchema>,
  res: Response,
  next: NextFunction
) => {
  const { data } = req;
  const files = req.files;
  try {
    Authenticate(data);

    if (!files || Array.isArray(files))
      throw new Error("Provide image & thumbnail");
    if (!files["image"] || files["image"].length < 1)
      throw new Error("Image is required");
    if (!files["thumbnail"] || files["thumbnail"].length < 1)
      throw new Error("Thumbnail is required");

    const response = await postService.blogPost({
      ...req.body,
      thumbnail: files["thumbnail"][0].filename,
      image: files["image"][0].filename,
    });
    res.status(200).send(response);
  } catch (error) {
    next(error);
  }
};
export const DeleteBlog = async (
  req: Request<IdSchema, {}, {}>,
  res: Response,
  next: NextFunction
) => {
  const { data } = req;
  const { id } = req.params;
  try {
    Authenticate(data);

    const response = await postService.deleteBlog({ _id: id });
    res.status(200).send(response);
  } catch (error) {
    next(error);
  }
};
export const GetBlogs = async (
  req: Request<{}, {}, {}>,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await postService.getBlogs();
    res.status(200).send(data);
  } catch (error) {
    next(error);
  }
};
export const GetFeaturedBlogs = async (
  req: Request<{}, {}, {}>,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await postService.getFeaturedBlogs();
    res.status(200).send(data);
  } catch (error) {
    next(error);
  }
};
export const GetBlog = async (
  req: Request<IdSchema, {}, {}>,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  try {
    const data = await postService.getBlog(id);
    res.status(200).send(data);
  } catch (error) {
    next(error);
  }
};
export const GetBlogBySlug = async (
  req: Request<IdSchema, {}, {}>,
  res: Response,
  next: NextFunction
) => {
  // id is refered as slug
  const { id } = req.params;
  try {
    const data = await postService.getBlogBySlug(id);
    res.status(200).send(data);
  } catch (error) {
    next(error);
  }
};
export const PutBlog = async (
  req: Request<BlogIdSchema, {}, BlogPutSchema>,
  res: Response,
  next: NextFunction
) => {
  const { data } = req;
  const { _id } = req.params;
  const files = req.files;
  try {
    Authenticate(data);
    if (files && Array.isArray(files)) throw new Error("Image cannot be array");

    const response = await postService.blogPut({
      ...req.body,
      isFeatured: req.body.isFeatured.toString() == "true",
      _id,
      thumbnail: files?.["thumbnail"]?.[0].filename,
      image: files?.["image"]?.[0].filename,
    });
    res.status(200).send(response);
  } catch (error) {
    next(error);
  }
};

//!Project
export const PostProject = async (
  req: Request<{}, {}, ProjectPostSchema>,
  res: Response,
  next: NextFunction
) => {
  const { data } = req;
  const files = req.files;
  try {
    if (!files) throw new Error("Images are required");
    if (!("logo" in files) || !("image" in files))
      throw new Error("Logo or Image is required");

    const logo = files["logo"]?.[0];
    const image = files["image"]?.[0];
    if (!logo) throw new Error("Logo is required");
    if (!image) throw new Error("Image is required");

    Authenticate(data);

    const response = await postService.projectPost({
      ...req.body,
      image: image.filename,
      logo: logo.filename,
    });
    res.status(200).send(response);
  } catch (error) {
    next(error);
  }
};
export const PutProject = async (
  req: Request<ProjectIdSchema, {}, ProjectPutSchema>,
  res: Response,
  next: NextFunction
) => {
  const { _id } = req.params;
  const data = req.data;
  const files = req.files;
  try {
    let logo, image;
    if (files && ("logo" in files || "image" in files)) {
      logo = files?.["logo"]?.[0].filename;
      image = files?.["image"]?.[0].filename;
    }

    Authenticate(data);

    const response = await postService.projectPut({
      ...req.body,
      isFeatured: req.body.isFeatured.toString() == "true",
      image,
      logo,
      _id,
    });
    res.status(200).send(response);
  } catch (error) {
    next(error);
  }
};
export const DeleteProject = async (
  req: Request<IdSchema, {}, {}>,
  res: Response,
  next: NextFunction
) => {
  const { data } = req;
  const { id } = req.params;
  try {
    Authenticate(data);

    const response = await postService.deleteProject({ _id: id });
    res.status(200).send(response);
  } catch (error) {
    next(error);
  }
};
export const GetProjects = async (
  req: Request<{}, {}, {}>,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await postService.getProjects();
    res.status(200).send(data);
  } catch (error) {
    next(error);
  }
};
export const GetFeaturedProjects = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await postService.getFeaturedProjects();
    res.status(200).send(data);
  } catch (error) {
    next(error);
  }
};
export const GetProject = async (
  req: Request<IdSchema, {}, {}>,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  try {
    const data = await postService.getProject(id);
    res.status(200).send(data);
  } catch (error) {
    next(error);
  }
};
