import { Runner, ID } from "../../Types/Global";
import { ChangePasswordSchema } from "../../Types/User";
import { User } from "../Models/User";

class UserRepository {
  //!User
  async FindUserByUsername({
    username,
    runner,
    requirePassword,
  }: {
    username: string;
    requirePassword?: boolean;
  } & Runner): Promise<User | null> {
    try {
      const repo = runner.manager.getRepository(User);
      return await repo.findOne(
        requirePassword
          ? {
              where: { username },
              select: ["_id", "username", "password", "updated", "inserted"],
            }
          : { where: { username } }
      );
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async FindUserById({
    _id,
    runner,
    requirePassword,
  }: ID & Runner & { requirePassword?: boolean }): Promise<User | null> {
    try {
      const repo = runner.manager.getRepository(User);
      return await repo.findOne(
        requirePassword
          ? {
              where: { _id },
              select: ["_id", "username", "password", "updated", "inserted"],
            }
          : { where: { _id } }
      );
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
  async ChangePassword({
    _id,
    newpassword,
    runner,
  }: Omit<ChangePasswordSchema, "oldpassword"> & Runner & ID) {
    try {
      const repo = runner.manager.getRepository(User);

      return await repo.save({
        _id,
        password: newpassword,
      });
    } catch (error: any) {
      error.level = "DB";
      throw error;
    }
  }
}

export default UserRepository;
