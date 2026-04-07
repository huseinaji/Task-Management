import { Injectable, UnauthorizedException } from '@nestjs/common';
import { comparePassword, hashPasword } from './utils/password';
import { SignUpDto } from './dto/signup.dto';
import { UserService } from '../user/user.service';
import { LoginDto } from './dto/login.dto';
import { accessTokenPayload } from 'src/common/types/access-token-payload.types';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService
  ) {}

  async validateUserPayload(payload: accessTokenPayload): Promise<any> {
    const user = await this.userService.findOne(payload.sid);
    if (!user) return null;
    return true;
  }

  async signUp(data: SignUpDto) {
    const hashedPass = await hashPasword(data.password);
    const user = await this.userService.create({ passwordHash: hashedPass, ...data });
    const { passwordHash, ...result} = user.get({plain: true});
    return result;
  }

  async login(data: LoginDto) {
    const user = await this.userService.findByUsername(data.username);

    if (!await comparePassword(data.password, user.passwordHash)) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload: accessTokenPayload = {
      sid: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    }
    const accessToken = this.issueAccessToken(payload)
    return accessToken;
  }

  issueAccessToken(payload: accessTokenPayload){
    return this.jwtService.sign(payload);
  }
}
