import {
  Table,
  Model,
  PrimaryKey,
  Default,
  DataType,
  Column,
  HasMany,
} from "sequelize-typescript";
import { User } from "@/model/User.model";

@Table({
  tableName: "roles",
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Role extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @HasMany(() => User)
  users?: User[];
}
