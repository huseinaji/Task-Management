import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../auth.service';
import { accessTokenPayload } from 'src/common/types/access-token-payload.types';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class Jwtstrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: "asdfwert",
    });
  }

  async validate(payload: accessTokenPayload): Promise<any> {
    console.log(payload)
    const user = await this.authService.validateUserPayload(payload);
    if (!user) {
      throw new UnauthorizedException();
    }
    return payload;
  }
}