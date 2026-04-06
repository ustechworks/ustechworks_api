import { NextFunction, Request, Response } from "express";
import Authenticate from "../../Utils/Authenticate";
import UserService from "../../Services/User.Service";
import {
  ChangePasswordSchema,
  ContactPostSchema,
  LoginSchema,
} from "../../Types/User";
import NodeMailer from "../../Utils/Nodemailer";
import { contactTemplate } from "../../Template/ContactTemplate";

const userService = new UserService();

export const userLogin = async (
  req: Request<{}, {}, LoginSchema>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { password, username } = req.body;
    const data = await userService.userLogin({
      username,
      password,
      userAgent: req.headers["user-agent"],
    });
    res.cookie("authorization", data.token, {
      httpOnly: false,
      secure: true,
      sameSite: "none",
    });
    res.status(200).send(data.user);
  } catch (error) {
    next(error);
  }
};
export const changePassword = async (
  req: Request<{}, {}, ChangePasswordSchema>,
  res: Response,
  next: NextFunction
) => {
  const { data } = req;
  try {
    Authenticate(data);

    const { newpassword, oldpassword } = req.body;

    const response = await userService.changePassword({
      _id: data._id,
      newpassword,
      oldpassword,
    });

    res.status(200).send(response);
  } catch (error) {
    next(error);
  }
};
