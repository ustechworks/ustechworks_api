import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1692703581634 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO user(_id, username, password) VALUES('ADMIN12345', 'admin', '$2b$10$VNO4ZaoRn/8WFTWvGLeoReHSkPS0mtt8OLlCZAmS1gVXXX7jjSKT6')`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM user WHERE _id = 'ADMIN12345'`);
  }
}
