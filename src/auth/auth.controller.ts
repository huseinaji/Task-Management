import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUpDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'signup'})
  @Post('signup')
  signup(@Body() data: SignUpDto){
    return this.authService.signUp(data);
  }

  @ApiOperation({ summary: 'login'})
  @Post('login')
  async login(@Body() data: LoginDto) {
    const result = await this.authService.login(data)
    return {
      message: 'success',
      accessToken: result
    }
  }
}
