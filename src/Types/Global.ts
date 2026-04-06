import { User } from "src/Database/Models/User";
import { IdSchema } from "src/Schema/Post.Schema";
import { QueryRunner } from "typeorm";
import { z } from "zod";

export {};

export type AuthType = Omit<User, "password"> & { userAgent: string };

declare global {
  namespace Express {
    interface Request {
      data: AuthType;
    }
  }
}

export type ID = {
  _id: string;
};
export type Runner = {
  runner: QueryRunner;
};

export type IdSchema = z.infer<typeof IdSchema>;
