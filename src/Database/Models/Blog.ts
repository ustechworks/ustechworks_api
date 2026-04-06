import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity()
export class Blog {
  @PrimaryColumn({
    length: 100,
    type: "varchar",
  })
  _id: string;

  @Column({
    length: 100,
    type: "varchar",
    unique: true,
  })
  slug: string;

  @Column({
    type: "boolean",
    default: false,
  })
  isFeatured: boolean;

  @Column({
    length: 100,
    type: "varchar",
  })
  author: string;

  @Column({
    length: 100,
    type: "varchar",
  })
  title: string;

  @Column({
    type: "text",
  })
  description: string;

  @Column({
    length: 100,
    type: "varchar",
  })
  readTime: string;

  @Column({
    type: "text",
  })
  image: string;

  @Column({
    type: "text",
  })
  thumbnail: string;

  @CreateDateColumn()
  inserted: Date;

  @UpdateDateColumn()
  updated: Date;
}
