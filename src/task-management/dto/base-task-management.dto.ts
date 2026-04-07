import { IsDate, IsEnum, IsNumber, IsOptional, IsString, MinLength } from "class-validator";
import { TaskStatus } from "../task-management.types";

export class BaseTaskManagementDto {
  @IsString()
  id: string;
  @IsString()
  title: string;
  @IsString()
  @MinLength(20)
  description: string;
  @IsEnum(TaskStatus)
  status: TaskStatus;
  @IsDate()
  requestedAt: Date;
  @IsDate()
  startedAt: Date;
  @IsDate()
  dueDate: Date;
  @IsNumber()
  @IsOptional()
  assignedTo?: number;
  @IsNumber()
  createdBy: number;
}