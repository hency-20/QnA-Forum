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
import { User } from "./User.model";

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
      type : DataType.UUID,
      allowNull: false
    })
    user_id!: string;

     @BelongsTo(() => User)
      user!: User;
}
