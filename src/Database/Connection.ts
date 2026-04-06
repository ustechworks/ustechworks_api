import { DataSource } from "typeorm";
import { Init1692703581634 } from "./Migrations/1693205765360-Init";
import { Blog } from "./Models/Blog";
import { User } from "./Models/User";
import { Project } from "./Models/Project";

export const AppDataSource: DataSource = new DataSource({
  type: process.env.DB as "mysql",
  host:
    process.env.ENV === "development"
      ? process.env.DB_DEV_HOST
      : process.env.DB_PROD_HOST,
  port:
    process.env.ENV === "development"
      ? (process.env.DB_DEV_PORT as number | undefined)
      : (process.env.DB_PROD_PORT as number | undefined),
  username:
    process.env.ENV === "development"
      ? process.env.DB_DEV_USER
      : process.env.DB_PROD_USER,
  password:
    process.env.ENV === "development"
      ? process.env.DB_DEV_PASSWORD
      : process.env.DB_PROD_PASSWORD,
  database:
    process.env.ENV === "development"
      ? process.env.DB_DEV_DATABASE
      : process.env.DB_PROD_DATABASE,
  entities: [User, Project, Blog],
  logging: true,
  synchronize: true,
  migrations: [Init1692703581634],
});
