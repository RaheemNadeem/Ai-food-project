import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { AuthUser, UserRole } from './auth.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly config: ConfigService,
    private readonly jwt: JwtService,
  ) {}

  async staffLogin(email: string, password: string): Promise<{ user: AuthUser; accessToken: string }> {
    const staffEmail = this.config.get<string>('STAFF_EMAIL') ?? 'manager@resto.com';
    const staffPassword = this.config.get<string>('STAFF_PASSWORD') ?? 'password';

    if (email !== staffEmail || password !== staffPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const user: AuthUser = { id: 'usr_staff_1', email, role: 'STAFF' };
    const accessToken = await this.jwt.signAsync({ sub: user.id, email: user.email, role: user.role });
    return { user, accessToken };
  }

  async validateJwtPayload(payload: { sub: string; email: string; role: UserRole }): Promise<AuthUser> {
    // In a real app, fetch from DB. Here we trust the token payload.
    return { id: payload.sub, email: payload.email, role: payload.role };
  }
}
