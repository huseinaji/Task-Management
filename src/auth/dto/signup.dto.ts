import { PickType } from "@nestjs/swagger";
import { IsString, Length } from "class-validator";
import { BaseUserDto } from "src/user/dto/base-user.dto";

export class SignUpDto extends PickType(BaseUserDto, ['username', 'email'] as const) {
  @IsString()
  @Length(5, 30)
  password: string
}