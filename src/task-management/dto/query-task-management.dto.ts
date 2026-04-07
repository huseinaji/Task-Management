import { PartialType } from "@nestjs/swagger";
import { BaseTaskManagementDto } from "./base-task-management.dto";

export class QueryTaskManagementDto extends PartialType(BaseTaskManagementDto) {}