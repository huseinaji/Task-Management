import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { TaskManagementService } from './task-management.service';
import { CreateTaskManagementDto } from './dto/create-task-management.dto';
import { QueryTaskManagementDto } from './dto/query-task-management.dto';
import { AuthGuard } from '@nestjs/passport';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { ApiOperation } from '@nestjs/swagger';
import { UpdateTaskManagementDto } from './dto/update-task-management.dto';

@Controller('task')
export class TaskManagementController {
  constructor(private readonly taskManagementService: TaskManagementService) {}

  @ApiOperation({ summary: 'create task with default status pending'})
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(
    @Body() data: CreateTaskManagementDto,
    @Req() req: any
  ){
    return this.taskManagementService.create(data, req.user)
  }

  @ApiOperation({ summary: 'Find All task with query'})
  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(@Query() query: QueryTaskManagementDto, pagination: PaginationDto) {
    return this.taskManagementService.findAll(query, pagination);
  }


  @ApiOperation({ summary: 'Update task with param id'})
  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(
    @Param('id') id: number, 
    @Body() data: UpdateTaskManagementDto, 
    @Req() req: any
  ) {
    return this.taskManagementService.update({id, updateDto: data}, req.user)
  }

  @ApiOperation({ summary: 'Assign Task to userid'})
  @UseGuards(AuthGuard('jwt'))
  @Post(':id/assign')
  async assignToUser(@Param('id') id: number, @Body('userId') userId: number) {
    const result = await this.taskManagementService.assignTask(id, userId)
    return {message: result}
  }

  @ApiOperation({ summary: 'Delete a task by param id'})
  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: number, @Req() req: any) {
    return this.taskManagementService.remove(id, req.user);
  }
}
