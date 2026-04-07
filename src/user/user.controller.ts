import { Controller, Delete, Get, Param, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { QueryUserDto } from './dto/query-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ summary: 'Find all user'})
  @Get()
  findAll(@Query() query: QueryUserDto, @Query() pagination: PaginationDto) {
    return this.userService.findAll(query, pagination)
  }

  @ApiOperation({ summary: 'Delete User by id'})
  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.userService.remove(id);
  }
}
