import { OmitType, PartialType } from "@nestjs/swagger";
import { BaseTaskManagementDto } from "./base-task-management.dto";

export class UpdateTaskManagementDto extends PartialType(OmitType(BaseTaskManagementDto, ['id', 'createdBy', 'dueDate'] as const)) {}