import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { createHmac } from 'crypto';
import { JWT_SECRET } from './auth.constants';
import { LoginDto } from './auth.dto';

function signToken(payload: Record<string, unknown>): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(
    JSON.stringify({
      ...payload,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 60 * 60,
    }),
  ).toString('base64url');
  const signature = createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url');
  return `${header}.${body}.${signature}`;
}

@Controller('auth')
export class AuthController {
  @Post('login')
  login(@Body() dto: LoginDto) {
    // Demo login sederhana: akun demo default atau validasi minimal.
    if (dto.password.length < 4) {
      throw new UnauthorizedException('Password tidak valid');
    }

    const user = {
      id: 1,
      email: dto.email,
      name: dto.email.split('@')[0],
    };

    return {
      accessToken: signToken({ sub: user.id, email: user.email }),
      user,
      note: 'Token demo ditandatangani menggunakan JWT_SECRET dari environment.',
    };
  }
}
