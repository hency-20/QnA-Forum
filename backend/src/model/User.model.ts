import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
  Unique,
  HasOne,
  HasMany,
} from "sequelize-typescript";
import { Role } from "@/model/Role.model";
import { Profile } from "@/model/Profile.model";
import { Question } from "@/model/Question.model";
import { Answer } from "@/model/Answer.model";
import { Comment } from "@/model/Comment.model";

@Table({
  tableName: "users",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class User extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Unique
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  email!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  password!: string;

  @ForeignKey(() => Role)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  role_id!: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  is_block!: boolean;

  @BelongsTo(() => Role)
  role!: Role;

  @HasOne(() => Profile)
  profile!: Profile;

  @HasMany(() => Question, { foreignKey: "user_id", as: "questions" })
  questions?: Question[];

  @HasMany(() => Answer, { foreignKey: "user_id", as: "answers" })
  answers?: Answer[];

  @HasMany(() => Comment)
comments!: Comment[];
}
