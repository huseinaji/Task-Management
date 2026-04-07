import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/base/base.service';
import { TaskManagement } from './entity/task-management.entity';
import { InjectModel } from '@nestjs/sequelize';
import { CreateTaskManagementDto } from './dto/create-task-management.dto';
import { accessTokenPayload } from 'src/common/types/access-token-payload.types';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { QueryTaskManagementDto } from './dto/query-task-management.dto';

@Injectable()
export class TaskManagementService extends BaseService<TaskManagement>{
  constructor(
    @InjectModel(TaskManagement) protected readonly model: typeof TaskManagement,
  ){
    super(model)
  }

  create(data: CreateTaskManagementDto, user: accessTokenPayload) {
    return super.create({
      ...data,
      createdBy: user.sid,
      requestedAt: new Date()
    })
  }

  findAll(queryDto: QueryTaskManagementDto, pagination?: PaginationDto): Promise<TaskManagement[]> {
    return super.findAll(queryDto, pagination)
  }

  findOne(id: string, user?: accessTokenPayload): Promise<TaskManagement> {
    return super.findOne(id)
  }

  assignTask(userId: number) {

  }
}
