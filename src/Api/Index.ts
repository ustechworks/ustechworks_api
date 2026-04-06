import { Express, Router } from "express";
import { apiLimiter, otpApiLimiter } from "../Utils/RateLimit";
import Post from "./Post";
import User from "./User";
import Contact from "./Contact";

const API = (app: Express): void => {
  const routerService: Router = Router();

  //INITIALIZE API
  User(routerService);
  Post(routerService);
  Contact(routerService);

  process.env.ENV === "production"
    ? app.use("/v1", apiLimiter, routerService)
    : app.use("/v1", routerService);
};

export default API;
