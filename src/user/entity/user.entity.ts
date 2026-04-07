import { Column, DataType, Model, Table } from "sequelize-typescript";
import { UserRole } from "src/common/types/access-token-payload.types";

@Table({
  timestamps: true
})
export class User extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare username: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare email: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare passwordHash: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: UserRole.USER
  })
  declare role: UserRole;
}