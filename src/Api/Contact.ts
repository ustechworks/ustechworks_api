import { Router } from "express";
import { SubmitContact } from "./Controllers/Contact.Controller";
import { ValidateBody } from "../Utils/Validator";
import { ContactPost } from "../Schema/User.Schema";

export default (app: Router): void => {
  const router = Router();
  app.use("/contact", router);

  router.post("/", ValidateBody(ContactPost), SubmitContact);
};
