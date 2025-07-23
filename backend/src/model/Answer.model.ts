import { BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import { User } from "./User.model";
import { Question } from "./Question.model";


@Table({
  tableName: "answers",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Answer extends Model{
@PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @Column({
    type : DataType.UUID,
    allowNull: false
  })
  user_id!: string;


  @ForeignKey(() => Question)
  @Column({
    type : DataType.UUID,
    allowNull: false
  })
  question_id!: string;
  

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  content!: string;

  @BelongsTo(() => User)
  user!: User;

  @BelongsTo(() => Question)
  question!: Question
}