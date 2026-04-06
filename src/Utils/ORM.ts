import { AppDataSource } from "../Database/Connection";
import {
  EntityTarget,
  ObjectLiteral,
  QueryRunner,
  SelectQueryBuilder,
} from "typeorm";

export const CreateQueryBuilder = async (
  Entity: EntityTarget<ObjectLiteral>,
  Reference: string
): Promise<SelectQueryBuilder<any>> => {
  try {
    const queryRunner = AppDataSource.createQueryBuilder(Entity, Reference);
    return queryRunner;
  } catch (error: any) {
    error.level = "DB";
    throw error;
  }
};
export const CreateQueryRunner = async (): Promise<QueryRunner> => {
  try {
    const queryRunner: QueryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    return queryRunner;
  } catch (error: any) {
    error.level = "DB";
    throw error;
  }
};

export const CreateTransaction = async () => {
  try {
    const queryRunner: QueryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    return queryRunner;
  } catch (error: any) {
    error.level = "DB";
    throw error;
  }
};
export const CommitTransaction = async (runner: QueryRunner) => {
  try {
    await runner.commitTransaction();
    await runner.release();
  } catch (error: any) {
    error.level = "DB";
    throw error;
  }
};
export const RollBackTransaction = async (runner: QueryRunner) => {
  try {
    await runner.rollbackTransaction();
    await runner.release();
  } catch (error: any) {
    error.errorLevel = "DB";
    throw error;
  }
};
export const ReleaseConnection = async (runner: QueryRunner) => {
  try {
    await runner.release();
  } catch (error: any) {
    error.errorLevel = "DB";
    throw error;
  }
};
