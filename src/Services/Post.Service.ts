import { CreateQueryRunner, ReleaseConnection } from "../Utils/ORM";
import {
  BlogPostSchema,
  BlogPutSchema,
  ProjectPostSchema,
  ProjectPutSchema,
} from "../Types/Post";
import PostRepository from "../Database/Repository/Post.Repository";
import { ID } from "../Types/Global";
import { DeleteResult } from "typeorm";
import Unsync from "../Utils/Unsync";
import path from "path";
import { NotFoundError } from "../Utils/HandleError";
import { Blog } from "../Database/Models/Blog";
import { createSlug, getSlugIndex } from "../Utils/helper";
import Logger from "../Utils/Logger";

class PostService {
  postRepository: PostRepository;
  constructor() {
    this.postRepository = new PostRepository();
  }

  //!Blog
  async blogPost({
    image,
    thumbnail,
    title,
    author,
    description,
    readTime,
  }: {
    image: string;
    thumbnail: string;
  } & BlogPostSchema) {
    const runner = await CreateQueryRunner();
    try {
      let slug = createSlug(title);
      const blog = await this.postRepository.FindBlogBySlug({ runner, slug });
      if (blog) {
        const index = getSlugIndex(blog.slug);
        slug = `${slug}-${index + 1}`;
        Logger.info("slug created " + slug);
      }

      const data = await this.postRepository.blogPost({
        image,
        thumbnail,
        title,
        author,
        description,
        readTime,
        slug,
        runner: runner,
      });
      if (!data) throw new Error("Error inserting blog");

      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async deleteBlog({ _id }: ID): Promise<DeleteResult> {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindBlogById({ runner, _id });
      if (!data) throw new Error("No blog found");

      const isDeleted = await this.postRepository.blogDelete({
        _id,
        runner,
      });

      if (
        isDeleted.affected &&
        isDeleted.affected > 0 &&
        process.env.PUBLIC_PATH
      ) {
        await Unsync(
          path.join(process.env.PUBLIC_PATH, "Blog", data.thumbnail)
        );
        await Unsync(path.join(process.env.PUBLIC_PATH, "Blog", data.image));
      }

      return isDeleted;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async getBlogs() {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindBlog({ runner });
      if (!data) throw new Error("No blogs found");
      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async getFeaturedBlogs() {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindFeaturedBlogs({ runner });
      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async getBlog(_id: string) {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindBlogById({ runner, _id });
      if (!data) throw new Error("No blog found");
      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async getBlogBySlug(slug: string) {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindBlogBySlug({ runner, slug });
      if (!data) throw new Error("No blog found");
      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async blogPut({
    description,
    title,
    _id,
    author,
    readTime,
    image,
    thumbnail,
    isFeatured,
  }: BlogPutSchema & {
    image?: string;
    thumbnail?: string;
  } & ID): Promise<Blog> {
    const runner = await CreateQueryRunner();
    try {
      const doesExist = await this.postRepository.FindBlogById({
        _id,
        runner,
      });
      if (!doesExist) throw new NotFoundError("Blog not found");

      const data = await this.postRepository.blogPut({
        description,
        runner,
        title,
        author,
        readTime,
        image,
        thumbnail,
        isFeatured,
        _id,
      });
      if (!data) throw new Error("Error updating blog");

      if (process.env.PUBLIC_PATH && image)
        await Unsync(
          path.join(process.env.PUBLIC_PATH, "Blog", doesExist.image)
        );
      if (process.env.PUBLIC_PATH && thumbnail)
        await Unsync(
          path.join(process.env.PUBLIC_PATH, "Blog", doesExist.thumbnail)
        );

      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }

  //!Project
  async projectPost({
    ...data
  }: { image: string; logo: string } & ProjectPostSchema) {
    const runner = await CreateQueryRunner();
    try {
      const response = await this.postRepository.projectPost({
        ...data,
        runner: runner,
      });
      if (!response) throw new Error("Error inserting project");

      return response;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async projectPut({
    _id,
    ...data
  }: { _id: string; image?: string; logo?: string } & ProjectPutSchema) {
    const runner = await CreateQueryRunner();
    try {
      const project = await this.postRepository.FindProjectById({
        runner,
        _id,
      });
      if (!project) throw new Error("No project found");

      const response = await this.postRepository.updateProject({
        _id,
        ...data,
        runner: runner,
      });
      if (!response) throw new Error("Error updating project");

      if (process.env.PUBLIC_PATH) {
        data.image &&
          (await Unsync(
            path.join(process.env.PUBLIC_PATH, "Project", project.image)
          ));
        data.logo &&
          (await Unsync(
            path.join(process.env.PUBLIC_PATH, "Project", project.logo)
          ));
      }

      return response;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async deleteProject({ _id }: ID): Promise<DeleteResult> {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindProjectById({ runner, _id });
      if (!data) throw new Error("No project found");

      const isDeleted = await this.postRepository.projectDelete({
        _id,
        runner,
      });

      if (
        isDeleted.affected &&
        isDeleted.affected > 0 &&
        process.env.PUBLIC_PATH
      ) {
        await Unsync(path.join(process.env.PUBLIC_PATH, "Project", data.image));
        await Unsync(path.join(process.env.PUBLIC_PATH, "Project", data.logo));
      }

      return isDeleted;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async getProjects() {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindProject({ runner });
      if (!data) throw new Error("No projects found");
      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async getFeaturedProjects() {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindFeaturedProjects({ runner });
      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
  async getProject(_id: string) {
    const runner = await CreateQueryRunner();
    try {
      const data = await this.postRepository.FindProjectById({ runner, _id });
      if (!data) throw new Error("No project found");
      return data;
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
}

export default PostService;
