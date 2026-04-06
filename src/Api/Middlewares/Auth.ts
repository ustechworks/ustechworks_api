import { NextFunction, Request, Response } from "express";
import { VerifyToken } from "../../Utils/JWT";
import { AuthType } from "../../Types/Global";

const Auth = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response<any> | void> => {
  try {
    const token = req.cookies.authorization;

    if (!token) return res.status(400).json({ error: "Token Missing" });

    const decode = VerifyToken<AuthType>(
      token,
      process.env.SECRET_ACCESS_KEY as string
    );

    if (!decode) throw new Error("Token Expired");

    if (
      req.headers["user-agent"] &&
      decode.userAgent !== req.headers["user-agent"]
    )
      throw new Error("Invalid Token");

    req.data = decode;

    next();
  } catch (err) {
    return res.status(401).json({ error: "Token Expired" });
  }
};

export default Auth;
