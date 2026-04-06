import Unique from "../../Utils/Unique";
import { ID, Runner } from "../../Types/Global";
import {
  BlogPostSchema,
  BlogPutSchema,
  ProjectPostSchema,
  ProjectPutSchema,
} from "../../Types/Post";
import { DeleteResult, Like } from "typeorm";
import { Blog } from "../Models/Blog";
import { Project } from "../Models/Project";

class PostRepository {
  constructor() {}

  //!Blog
  FindBlog({ runner }: Runner): Promise<Blog[] | null> {
    try {
      const repo = runner.manager.getRepository(Blog);

      const data = repo.find();

      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  FindFeaturedBlogs({ runner }: Runner): Promise<Blog[]> {
    try {
      const repo = runner.manager.getRepository(Blog);

      const data = repo.find({ where: { isFeatured: true } });

      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async FindBlogById({ _id, runner }: ID & Runner) {
    try {
      const repo = runner.manager.getRepository(Blog);
      return await repo.findOne({
        where: { _id },
      });
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async FindBlogBySlug({ slug, runner }: { slug: string } & Runner) {
    try {
      const repo = runner.manager.getRepository(Blog);
      return await repo.findOne({
        order: { inserted: "desc" },
        where: { slug: Like(`${slug}%`) },
      });
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async blogPost({
    runner,
    ...payload
  }: BlogPostSchema & {
    slug: string;
    thumbnail: string;
    image: string;
  } & Runner) {
    try {
      const repo = runner.manager.getRepository(Blog);
      const data = await repo.save({
        _id: Unique(),
        ...payload,
      });

      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async blogDelete({ _id, runner }: ID & Runner): Promise<DeleteResult> {
    try {
      const repo = runner.manager.getRepository(Blog);
      const data: DeleteResult = await repo.delete({ _id });
      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async blogPut({
    runner,
    ...payload
  }: BlogPutSchema & { image?: string; thumbnail?: string } & Runner &
    ID): Promise<Blog | null> {
    try {
      const repo = runner.manager.getRepository(Blog);
      const data = await repo.save({
        ...payload,
      } as Partial<Blog>);
      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  //!Project
  FindProject({ runner }: Runner) {
    try {
      const repo = runner.manager.getRepository(Project);

      const data = repo.find({ order: { inserted: "ASC" } });

      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  FindFeaturedProjects({ runner }: Runner): Promise<Project[]> {
    try {
      const repo = runner.manager.getRepository(Project);

      const data = repo.find({ where: { isFeatured: true } });

      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async FindProjectById({ _id, runner }: ID & Runner) {
    try {
      const repo = runner.manager.getRepository(Project);
      return await repo.findOne({
        where: { _id },
      });
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async projectPost({
    image,
    logo,
    runner,
    ...payload
  }: ProjectPostSchema & { image: string; logo: string } & Runner) {
    try {
      const repo = runner.manager.getRepository(Project);
      const data = await repo.save({
        _id: Unique(),
        image,
        logo,
        ...payload,
      });

      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async updateProject({
    runner,
    _id,
    ...payload
  }: Partial<ProjectPutSchema & { image: string; logo: string }> & {
    _id: string;
  } & Runner) {
    try {
      const repo = runner.manager.getRepository(Project);
      const data = await repo.save({
        _id,
        ...payload,
      });

      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async projectDelete({ _id, runner }: ID & Runner): Promise<DeleteResult> {
    try {
      const repo = runner.manager.getRepository(Project);
      const data: DeleteResult = await repo.delete({ _id });
      return data;
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
}
export default PostRepository;
