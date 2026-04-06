import { Router } from "express";
import { IdSchema } from "../Schema/Post.Schema";
import {
  ChangePasswordSchema,
  LoginSchema,
} from "../Schema/User.Schema";
import { ValidateBody, ValidateParams } from "../Utils/Validator";
import {
  changePassword,
  userLogin,
} from "./Controllers/User.Controller";
import Auth from "./Middlewares/Auth";

const User = (router: Router): void => {
  router.post("/user/login", ValidateBody(LoginSchema), userLogin);
  router.put(
    "/user/change-password",
    Auth,
    ValidateBody(ChangePasswordSchema),
    changePassword
  );
};

export default User;
