import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/base/base.service';
import { User } from './entity/user.entity';
import { InjectModel } from '@nestjs/sequelize';
import { CreateUserDto } from './dto/create-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { QueryUserDto } from './dto/query-user.dto';

@Injectable()
export class UserService extends BaseService<User>  {
  constructor(
    @InjectModel(User) protected model: typeof User,
  ) {
    super(model);
  }

  create(data: CreateUserDto) {
    return super.create(data);
  }

  findAll(query: QueryUserDto, pagination?: PaginationDto): Promise<User[]> {
    return super.findAll(query, pagination)
  }

  findOne(id: number) {
    return super.findOne(id);
  }

  async findByUsername(username: string) {
    const userData = await this.model.findOne({
      where: {
        username
      },
    });
    return this.validateExisting(userData);
  }
}
