import { Module } from '@nestjs/common';
import { TaskManagementService } from './task-management.service';
import { TaskManagementController } from './task-management.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TaskManagement } from './entity/task-management.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([TaskManagement]),
  ],
  controllers: [TaskManagementController],
  providers: [TaskManagementService],
})
export class TaskManagementModule {}
