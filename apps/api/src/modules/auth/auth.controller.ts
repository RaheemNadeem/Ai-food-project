import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CustomerRequestMagicLinkDto } from './dto/customer-request-magic-link.dto';
import { CustomerVerifyDto } from './dto/customer-verify.dto';
import { StaffLoginDto } from './dto/staff-login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  // Customer auth (placeholder)
  @Post('customer/request-magic-link')
  @HttpCode(204)
  async requestMagicLink(@Body() _dto: CustomerRequestMagicLinkDto): Promise<void> {
    // TODO: send email/otp.
    return;
  }

  @Post('customer/verify')
  async customerVerify(@Body() _dto: CustomerVerifyDto) {
    return { user: { id: 'usr_customer_1', email: 'alice@example.com', role: 'CUSTOMER' as const } };
  }

  // Staff auth (JWT)
  @Post('staff/login')
  async staffLogin(@Body() dto: StaffLoginDto) {
    const { user, accessToken } = await this.auth.staffLogin(dto.email, dto.password);
    return { user, accessToken };
  }

  @Post('logout')
  @HttpCode(204)
  async logout(): Promise<void> {
    // With JWT, logout is client-side. Placeholder for future cookie sessions.
    return;
  }
}
