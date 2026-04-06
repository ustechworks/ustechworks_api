import { Router } from "express";
import {
  IdSchema,
  BlogPostSchema,
  BlogPutSchema,
  ProjectIdSchema,
  ProjectPostSchema,
} from "../Schema/Post.Schema";
import { ValidateBody, ValidateParams } from "../Utils/Validator";
import {
  DeleteBlog,
  GetBlog,
  PostBlog,
  PutBlog,
  PostProject,
  PutProject,
  DeleteProject,
  GetProject,
  GetProjects,
  GetBlogs,
  GetBlogBySlug,
  GetFeaturedBlogs,
  GetFeaturedProjects,
} from "./Controllers/Post.Controller";
import Auth from "./Middlewares/Auth";
import BlogFile from "../Database/Storage/Blog";
import ProjectFile from "../Database/Storage/Project";

const Post = (router: Router): void => {
  //!Blog
  router.post(
    "/blog",
    Auth,
    BlogFile.fields([
      { name: "thumbnail", maxCount: 1 },
      { name: "image", maxCount: 1 },
    ]),
    ValidateBody(BlogPostSchema, true),
    PostBlog
  );
  router.get("/blog", GetBlogs);
  router.get("/blog/featured", GetFeaturedBlogs);
  router.get("/blog/:id/by-slug", ValidateParams(IdSchema), GetBlogBySlug);
  router.get("/blog/:id", ValidateParams(IdSchema), GetBlog);
  router.delete("/blog/:id", Auth, ValidateParams(IdSchema), DeleteBlog);
  router.put(
    "/blog/:_id",
    Auth,
    BlogFile.fields([
      { name: "thumbnail", maxCount: 1 },
      { name: "image", maxCount: 1 },
    ]),
    ValidateBody(BlogPutSchema),
    PutBlog
  );

  //!Project
  router.post(
    "/projects",
    Auth,
    ProjectFile.fields([
      { name: "logo", maxCount: 1 },
      { name: "image", maxCount: 1 },
    ]),
    ValidateBody(ProjectPostSchema, true),
    PostProject
  );
  router.get("/projects", GetProjects);
  router.get("/projects/featured", GetFeaturedProjects);
  router.get("/projects/:id", ValidateParams(IdSchema), GetProject);
  router.delete("/projects/:id", Auth, ValidateParams(IdSchema), DeleteProject);
  router.put(
    "/projects/:_id",
    Auth,
    ProjectFile.fields([
      { name: "logo", maxCount: 1 },
      { name: "image", maxCount: 1 },
    ]),
    ValidateParams(ProjectIdSchema),
    ValidateBody(ProjectPostSchema, true),
    PutProject
  );
};

export default Post;
