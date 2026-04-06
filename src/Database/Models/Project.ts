import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity()
export class Project {
  @PrimaryColumn({
    length: 100,
    type: "varchar",
  })
  _id: string;

  @Column({
    type: "text",
  })
  image: string;

  @Column({
    type: "text",
  })
  logo: string;

  @Column({
    length: 100,
    type: "varchar",
  })
  name: string;

  @Column({
    length: 100,
    type: "varchar",
  })
  category: string;

  @Column({
    length: 100,
    type: "varchar",
    nullable: true,
  })
  country: string | null;

  @Column({
    length: 100,
    type: "varchar",
  })
  url: string;

  @Column({
    type: "boolean",
    default: false,
  })
  isFeatured: boolean;

  @CreateDateColumn()
  inserted: Date;

  @UpdateDateColumn()
  updated: Date;
}
