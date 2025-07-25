import {
  Table,
  Model,
  PrimaryKey,
  Default,
  DataType,
  Column,
  HasMany,
  BelongsToMany,
} from "sequelize-typescript";
import { QuestionTag } from "@/model/QuestionTag.model";
import { Question } from "@/model/Question.model";

@Table({
  tableName: "tags",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Tag extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true
  })
  name!: string;

  @BelongsToMany(() => Question, () => QuestionTag)
  questions!: Question[];
}
