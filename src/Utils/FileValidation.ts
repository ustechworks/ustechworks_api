import multer, { Multer } from "multer";
import path from "path";

/**
 * If the file type is a jpeg, jpg, png, or gif, then return true, otherwise return an error.
 * @param file - The file that is being uploaded.
 * @param cb - Callback function
 * @returns a callback function.
 */
function CheckFileType(
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
  isFile?: boolean
) {
  const filetypes = isFile ? /docx|pdf|xlxs|csv/ : /jpeg|jpg|png|gif|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error(isFile ? "Error: Files Only!" : "Error: Images Only!"));
  }
}

export default CheckFileType;
