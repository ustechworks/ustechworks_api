import { NextFunction, Request, Response } from "express";
import Logger from "./Logger";
import Unsync from "./Unsync";

const HandleError = () => {
  return async (err: any, req: Request, res: Response, next: NextFunction) => {
    if (req.file) {
      await Unsync(req.file.path);
    }
    if (req.files) {
      for (let i = 0; i < req.files.length; i++) {
        await Unsync((req.files as Express.Multer.File[])[i].path);
      }
    }
    if (err.level === "DB") {
      Logger.error(err.message);
      res.status(500).send({ error: "Internal Server Error" });
    } else {
      res.status(400).send({ error: err.message ? err.message : err });
    }
  };
};
export default HandleError;

export class NotFoundError extends Error {
  constructor(m: string) {
    super();
    this.message = m;
  }
}
