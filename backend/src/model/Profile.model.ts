import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from "sequelize-typescript";
import { User } from "@/model/User.model";

@Table({
  tableName: "user_profile",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Profile extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @Unique
  @Column(DataType.INTEGER)
  user_id!: number;

  @Column({
    type: DataType.TEXT,
  })
  bio?: string;

  @Column(DataType.STRING)
  img_url?: string;

  @BelongsTo(() => User)
  user!: User;
}
