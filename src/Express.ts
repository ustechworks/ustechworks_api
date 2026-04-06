import express, { Express, NextFunction, Request, Response } from "express";
import helmet, { xssFilter } from "helmet";
import cors from "cors";
import HandleError from "./Utils/HandleError";
import Logger from "./Utils/Logger";
import API from "./Api/Index";
import Auth from "./Api/Middlewares/Auth";
import cookieParser from "cookie-parser";

const InitExpress = (app: Express) => {
  if (!process.env.PUBLIC_PATH) throw new Error("Public path is required");

  app.use(xssFilter());
  app.use(helmet({ crossOriginResourcePolicy: false }));
  app.use(
    cors({
      origin: function (origin, callback) {
        if (
          !origin ||
          /^(https?:\/\/)?(\w+\.)?ustechworks\.com$/.test(origin) ||
          "http://localhost:3000"
        ) {
          callback(null, true);
        } else {
          callback(new Error("Not allowed by CORS"));
        }
      },
      credentials: true,
    })
  );
  app.use(cookieParser());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static(process.env.PUBLIC_PATH));

  //API's
  API(app);

  app.get(
    "/v1/healthcheck",
    Auth,
    (req: Request, res: Response, next: NextFunction) => {
      res.status(200).send({ result: true });
    }
  );

  //Handle Error
  app.use(HandleError());

  const PORT: string | number = process.env.PORT || 9000;
  app.listen(PORT, () => Logger.info(`Server Starting: ${PORT}`));
};

export default InitExpress;
