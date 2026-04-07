import { Model, ModelCtor } from "sequelize-typescript"
import { ConflictException, HttpStatus, NotFoundException } from "@nestjs/common"
import { PaginationDto } from "../dto/pagination.dto";
import { UniqueConstraintError } from "sequelize";
import { accessTokenPayload } from "../types/access-token-payload.types";


export abstract class BaseAbstractService<T extends Model> {
  abstract create(createDto: any): Promise<T>;
  abstract findAll(queryDto: any): Promise<T[]>;
  abstract findOne(id: string): Promise<T>;
  abstract update(updateOptions: object): Promise<T>;
  abstract remove(id: string): Promise<boolean>;
  protected abstract validateExisting(entity: T | null): T;
}

export interface UpdateOptions<TDto=any> {
  id: string;
  updateDto: TDto;
}

export interface CreateOptions<TDto=any> {
  createDto: TDto;
}

export interface FindAllOptions<TDto=any> {
  queryDto: TDto;
}

export abstract class BaseService<T extends Model> extends BaseAbstractService<T> {
  constructor(protected readonly model: ModelCtor<T>) {
    super();
  }
  async create(data: any, user?: accessTokenPayload): Promise<T> {
    try {
      return await this.model.create({ ...data })
    } catch (err) {
      if (err instanceof UniqueConstraintError) {
        throw new ConflictException({
          message: err.errors[0].message,
          error: 'Conflict',
          field: err.errors[0].path,
          statusCode: HttpStatus.CONFLICT,
        });
      }
      throw err;
    }
  }

  findAll(queryDto: any, pagination: PaginationDto = new PaginationDto()): Promise<T[]> {
    const { limit, offset } = pagination.getPagination()
    return this.model.findAll({ 
      where: { ...queryDto },
      order: [['createdAt', 'DESC']],
      limit,
      offset
    })
  }

  async findOne(id: string, user?: accessTokenPayload): Promise<T> {
    const entity = await this.model.findByPk(id)
    return this.validateExisting(entity);
  }

  async update(updateOptions: UpdateOptions, user?: accessTokenPayload): Promise<T> {
    const entity = await this.findOne(updateOptions.id);
    await entity.update({ ...updateOptions.updateDto });
    return entity;
  }

  async remove(id: string, user?: accessTokenPayload): Promise<boolean> {
    const entity = await this.findOne(id);
    await entity.destroy();
    return true;
  }

  protected validateExisting(entity: T | null): T {
    if (!entity) {
      throw new NotFoundException('Data not found');
    }
    return entity;
  }
}