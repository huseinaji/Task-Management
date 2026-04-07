import { Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { TaskStatus } from "../tas-management.types";
import { User } from "src/user/entity/user.entity";

@Table({
  timestamps: true
})
export class TaskManagement extends Model {
  @Column({
    type: DataType.STRING
  })
  declare title: string;
  @Column({
    type: DataType.STRING
  })
  declare description: string;
  @Column({
    type: DataType.STRING
  })
  declare status: TaskStatus;
  @Column({
    type: DataType.DATE
  })
  declare requestedAt: Date;
  @Column({
    type: DataType.DATE
  })
  declare startedAt: Date;
  @Column({
    type: DataType.DATE
  })
  declare dueDate: Date;
  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  declare assignedTo: User;
  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare createdBy: User;
}