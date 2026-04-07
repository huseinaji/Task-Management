import { IsEmail, IsEnum, IsNumber, IsString } from "class-validator";
import { UserRole } from "src/common/types/access-token-payload.types";

export class BaseUserDto {
  @IsNumber()
  id: number;
  @IsString()
  username: string;
  @IsEmail()
  email: string;
  @IsString()
  passwordHash: string;
  @IsEnum(UserRole)
  role: UserRole;
}