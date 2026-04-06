import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import Unsync from "./Unsync";

const ValidateBody =
  <T>(schema: z.Schema<T>, hasFile = false) =>
  async (req: Request<any, any, T, any>, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync(req.body);

      return next();
    } catch (error) {
      if (!hasFile) return res.status(400).send(error);
      const files = req.files as Express.Multer.File[];

      if (!files || files.length < 1) return res.status(400).send(error);

      files.forEach(async (item, index) => {
        await Unsync(item.path);
      });

      return res.status(400).send(error);
    }
  };

const ValidateParams =
  <T>(schema: z.Schema<T>) =>
  async (req: Request<T, any, any, any>, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync(req.params);

      return next();
    } catch (error) {
      return res.status(400).send(error);
    }
  };

export { ValidateBody, ValidateParams };
