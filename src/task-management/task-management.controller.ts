import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { TaskManagementService } from './task-management.service';
import { CreateTaskManagementDto } from './dto/create-task-management.dto';
import { QueryTaskManagementDto } from './dto/query-task-management.dto';
import { AuthGuard } from '@nestjs/passport';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('task')
export class TaskManagementController {
  constructor(private readonly taskManagementService: TaskManagementService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(
    @Body() data: CreateTaskManagementDto,
    @Req() req: any
  ){
    return this.taskManagementService.create(data, req.user)
  }

  @Get()
  findAll(@Query() query: QueryTaskManagementDto, pagination: PaginationDto) {
    return this.taskManagementService.findAll(query, pagination);
  }

  @Post(':id/assign')
  assignToUser(@Param('id') id: string, @Body('userId') userId: number) {
    return this.taskManagementService.assignTask(userId)
  }
}
