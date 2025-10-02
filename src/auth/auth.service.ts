/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/only-throw-error */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = this.users.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await this.users.verifyPassword(user as any, password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const access = await this.jwt.signAsync(
      {
        sub: (user as any).id, // the subject = this user’s unique ID
      },
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      },
    );

    const refresh = await this.jwt.signAsync(
      {
        sub: (user as any).id,
        type: 'refresh', //to be distinct than access token
      },
      {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '7d',
      },
    );

    return {
      access,
      refresh,
    };
  }

  async refresh(token: string) {
    try {
      const payload = await this.jwt.verifyAsync(token, {
        ignoreExpiration: false,
        secret: process.env.JWT_REFRESH_SECRET,
      }); // throws if invalid or expired

      if (payload.type !== 'refresh') throw 0;

      const access = await this.jwt.signAsync(
        {
          sub: payload.sub,
          email: payload.email,
        },
        { expiresIn: process.env.JWT_EXPIRES_IN },
      );

      return {
        access,
      };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }
}
