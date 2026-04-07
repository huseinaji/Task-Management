import { PickType } from "@nestjs/swagger";
import { BaseTaskManagementDto } from "./base-task-management.dto";

export class CreateTaskManagementDto extends PickType(BaseTaskManagementDto, ['title', 'description', 'dueDate', 'assignedTo'] as const) {}