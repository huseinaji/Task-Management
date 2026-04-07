import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { BaseService, UpdateOptions } from 'src/common/base/base.service';
import { TaskManagement } from './entity/task-management.entity';
import { InjectModel } from '@nestjs/sequelize';
import { CreateTaskManagementDto } from './dto/create-task-management.dto';
import { accessTokenPayload, UserRole } from 'src/common/types/access-token-payload.types';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { QueryTaskManagementDto } from './dto/query-task-management.dto';
import { User } from 'src/user/entity/user.entity';
import { UpdateTaskManagementDto } from './dto/update-task-management.dto';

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

  findAll(queryDto: QueryTaskManagementDto, pagination: PaginationDto = new PaginationDto()): Promise<TaskManagement[]> {
    const { limit, offset } = pagination.getPagination()
    return this.model.findAll({ 
      where: { ...queryDto },
      order: [['createdAt', 'DESC']],
      include: [
        {model: User, required: false, as: 'assigned', attributes: ['id', 'username']},
        {model: User, required: true, as: 'creator', attributes: ['id', 'username']}
      ],
      limit,
      offset
    })
  }

  findOne(id: number): Promise<TaskManagement> {
    return super.findOne(id)
  }

  async assignTask(id: number, userId: number) {
    const task = await this.findOne(id);

    const plainTask = task.get({plain: true})
    if (plainTask.createdBy === userId) {
      throw new BadRequestException('can not assign to owner')
    }
    return await task.update({assignedTo: userId})
  }

  async update(updateOptions: UpdateOptions<UpdateTaskManagementDto>, user: accessTokenPayload): Promise<TaskManagement> {
    const taskData = await this.findOne(updateOptions.id)
    const plainTaskData = taskData.get({plain: true})

    this.validateUpdate(plainTaskData, user)

    return taskData.update({...updateOptions.updateDto}, {where: {id: updateOptions.id}});
  }

  async remove(id: number, user: accessTokenPayload): Promise<boolean> {
    const entity = await this.findOne(id);
    
    this.validateUpdate(entity.get({plain: true}), user)
    await entity.destroy();
    return true;
  }

  validateUpdate(plainEntity: TaskManagement, user: accessTokenPayload) {
    if (user.role === UserRole.ADMIN) return;
    if (plainEntity.createdBy !== user.sid || (plainEntity.assignedTo != null && plainEntity.assignedTo !== user.sid)) {
      throw new ForbiddenException('You cannot update this data');
    }
  }
}
