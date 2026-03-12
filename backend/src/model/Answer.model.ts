import {
  BelongsTo,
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
import { Question } from "@/model/Question.model";
import { Comment } from "@/model/Comment.model";
import { Vote } from "@/model/Vote.model";

@Table({
  tableName: "answers",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Answer extends Model {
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

  @ForeignKey(() => Question)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  question_id!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  content!: string;

  @BelongsTo(() => User, { foreignKey: "user_id", as: "user" })
  user!: User;

  @BelongsTo(() => Question)
  question!: Question;

  @HasMany(() => Comment, {
    foreignKey: "comment_id",
    scope: { comment_type: "answer" },
    constraints: false,
  })
  comments?: Comment[];

  @HasMany(() => Vote, {
    foreignKey: "votable_id",
    scope: { votable_type: "answer" },
    constraints: false,
  })
  votes?: Vote[];
}
