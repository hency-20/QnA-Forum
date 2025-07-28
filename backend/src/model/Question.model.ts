import {
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { User } from "@/model/User.model";
import { QuestionTag } from "@/model/QuestionTag.model";
import { Tag } from "@/model/Tags.model";
import { Comment } from "@/model/Comment.model";
import { Vote } from "@/model/Vote.model";
import { Answer } from "./Answer.model";

@Table({
  tableName: "questions",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Question extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  user_id!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  title!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  description!: string;

  @Default(false)
  @Column({
    type: DataType.BOOLEAN,
  })
  is_closed!: boolean;

  @BelongsTo(() => User)
  user!: User;

  @BelongsToMany(() => Tag, () => QuestionTag)
  tags!: Tag[];

  @HasMany(() => Answer)
  answers?: Answer[];
  @HasMany(() => Comment, {
    foreignKey: "comment_id",
    scope: { comment_type: "question" },
    constraints: false,
  })
  comments?: Comment[];

  @HasMany(() => Vote, {
    foreignKey: "votable_id",
    scope: { votable_type: "question" },
    constraints: false,
  })
  votes?: Vote[];
}
