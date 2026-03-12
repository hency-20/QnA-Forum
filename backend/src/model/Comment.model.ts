import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { User } from "@/model/User.model";
import { Question } from "@/model/Question.model";
import { Answer } from "@/model/Answer.model";

@Table({
  tableName: "comments",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Comment extends Model {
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
    type: DataType.UUID,
    allowNull: false,
  })
  comment_id!: string;

  @Column({
    type: DataType.STRING,
  })
  comment_type!: "question" | "answer";

  @Column({
    type: DataType.TEXT,
  })
  content!: string;

  @BelongsTo(() => Question, {
    foreignKey: "comment_id",
    constraints: false,
  })
  question?: Question;

  @BelongsTo(() => Answer, {
    foreignKey: "comment_id",
    constraints: false,
  })
  answer?: Answer;

  @BelongsTo(() => User)
  user!: User;
}
