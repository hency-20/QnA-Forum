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
  tableName: "votes",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Vote extends Model {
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
  votable_id!: string;

  @Column({
    type: DataType.STRING,
  })
  votable_type!: "question" | "answer";

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  vote_type!: "up" | "down";

  @BelongsTo(() => Question , {
     foreignKey: "votable_id",
    constraints: false,
  })question?: Question;

  @BelongsTo(() => Answer, {
     foreignKey: "votable_id",
    constraints: false,
  })answers?: Answer;

  @BelongsTo(() => User)
  user!: User;
}
