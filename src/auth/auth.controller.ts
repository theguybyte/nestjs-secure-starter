import { Body, Controller, Post } from '@nestjs/common';
import { IsEmail, IsJWT, IsString, MinLength } from 'class-validator';
import { AuthService } from './auth.service';

class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}

class RefreshDTO {
  @IsString()
  @IsJWT()
  refresh: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  //POST /auth/login
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto.email, dto.password);
  }

  //POST /auth/refresh
  @Post('refresh')
  refresh(@Body() dto: RefreshDTO) {
    return this.auth.refresh(dto.refresh);
  }
}
