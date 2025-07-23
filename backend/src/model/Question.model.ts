import { BelongsTo, BelongsToMany, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import { User } from "./User.model";
import { QuestionTag } from "./QuestionTag.model";
import { Tag } from "./Tags.model";


@Table({
  tableName: "questions",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Question extends Model{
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

  @BelongsTo(() => User)
  user!: User;

  @BelongsToMany(() => Tag, () => QuestionTag)
  tags!: Tag[];
}