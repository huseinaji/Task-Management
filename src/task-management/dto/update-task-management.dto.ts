import { OmitType } from "@nestjs/swagger";
import { BaseTaskManagementDto } from "./base-task-management.dto";

export class UpdateTaskManagementDto extends OmitType(BaseTaskManagementDto, ['id', 'createdBy', 'dueDate'] as const) {}