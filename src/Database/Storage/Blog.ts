import { Request } from "express";
import multer from "multer";
import path from "path";
import CheckFileType from "../../Utils/FileValidation";

const BlogStorage: multer.StorageEngine = multer.diskStorage({
  destination: function (
    req: Request<{}, {}, {}>,
    file: Express.Multer.File,
    cb
  ) {
    const { data } = req;
    if (!data || !process.env.PUBLIC_PATH) return;

    cb(null, path.join(process.env.PUBLIC_PATH, "Blog"));
  },
  filename: function (req: Request, file: Express.Multer.File, cb) {
    const { data } = req;
    if (!data) return;

    cb(
      null,
      file.fieldname +
        Date.now() +
        Math.floor(Math.random() * 10000) +
        "." +
        file.originalname.split(".")[file.originalname.split(".").length - 1]
    );
  },
});

const BlogFile: multer.Multer = multer({
  storage: BlogStorage,
  fileFilter: function (
    req: Request,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback
  ) {
    CheckFileType(file, cb);
  },
});

export default BlogFile;
