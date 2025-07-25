import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { Question } from "@/model/Question.model";
import { Tag } from "@/model/Tags.model";

@Table({
  tableName: "question_tags",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class QuestionTag extends Model {
  @PrimaryKey
  @ForeignKey(() => Question)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  question_id!: string;

  @BelongsTo(() => Question)
  question!: Question;

   @PrimaryKey
  @ForeignKey(() => Tag)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  tag_id!: string;

  @BelongsTo(() => Tag)
  tag!: Tag;
}
