import UserRepository from "../Database/Repository/User.Repository";
import {
  ChangePasswordSchema,
  ContactPostSchema,
  LoginSchema,
} from "../Types/User";
import { CreateQueryRunner, ReleaseConnection } from "../Utils/ORM";
import { NotFoundError } from "../Utils/HandleError";
import { HashString, VerifyString } from "../Utils/Hash";
import { CreateToken } from "../Utils/JWT";
import { User } from "../Database/Models/User";
import { ID, IdSchema } from "../Types/Global";
import { DeleteResult } from "typeorm";

class UserService {
  userRepository: UserRepository;
  constructor() {
    this.userRepository = new UserRepository();
  }

  //!User
  async userLogin({
    username,
    password,
    userAgent,
  }: LoginSchema & { userAgent?: string }): Promise<{
    token: string;
    user: Omit<User, "password"> & { password: null };
  }> {
    const runner = await CreateQueryRunner();
    try {
      const doesUserExist = await this.userRepository.FindUserByUsername({
        username,
        runner,
        requirePassword: true,
      });
      if (!doesUserExist) throw new NotFoundError("User not found");

      const isValid = await VerifyString(password, doesUserExist.password);

      if (!isValid) throw new Error("Invalid Credential");

      const token = CreateToken({
        data: {
          ...doesUserExist,
          password: null,
          userAgent: userAgent ? userAgent : undefined,
        },
        secretKey: process.env.SECRET_ACCESS_KEY as string,
        exp: "6h",
      });

      return { token, user: { ...doesUserExist, password: null } };
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }

  async changePassword({
    _id,
    newpassword,
    oldpassword,
  }: ChangePasswordSchema & ID): Promise<{ result: boolean }> {
    const runner = await CreateQueryRunner();
    try {
      const doesUserExist = await this.userRepository.FindUserById({
        _id,
        runner,
        requirePassword: true,
      });

      if (!doesUserExist) throw new NotFoundError("User not found");

      const isValid = await VerifyString(oldpassword, doesUserExist.password);
      if (!isValid) throw new Error("Invalid Credential");

      if (oldpassword === newpassword)
        throw new Error("New password cannot be same as old password");

      const hashPassword = await HashString(newpassword);

      const response = await this.userRepository.ChangePassword({
        _id,
        newpassword: hashPassword,
        runner,
      });

      return { result: true };
    } catch (error) {
      throw error;
    } finally {
      await ReleaseConnection(runner);
    }
  }
}

export default UserService;
