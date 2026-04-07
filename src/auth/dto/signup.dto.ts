import { PickType } from "@nestjs/swagger";
import { IsString } from "class-validator";
import { BaseUserDto } from "src/user/dto/base-user.dto";

export class SignUpDto extends PickType(BaseUserDto, ['username', 'email'] as const) {
  @IsString()
  password: string
}