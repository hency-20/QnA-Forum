import { BelongsTo, BelongsToMany, Column, DataType, Default, ForeignKey, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import { User } from "./User.model";
import { QuestionTag } from "./QuestionTag.model";
import { Tag } from "./Tags.model";
import { Comment } from "./Comment.model";
import { Vote } from "./Vote.model";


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

  @HasMany(() => Comment,{
    foreignKey: "comment_id",
    scope: {comment_type: "question"},
    constraints: false
  })
  comments?: Comment[];

    @HasMany(() => Vote,{
    foreignKey: "votable_id",
    scope: {votable_type: "question"},
    constraints: false
  })
  votes?: Vote[];
}