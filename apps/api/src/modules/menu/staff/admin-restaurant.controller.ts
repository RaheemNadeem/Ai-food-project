import { Body, Controller, Patch, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/roles.decorator';

@Controller('admin/restaurant')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('STAFF', 'ADMIN')
export class AdminRestaurantController {
  @Patch()
  patchRestaurant(@Body() body: Record<string, unknown>) {
    // Placeholder: update hours, prep time, contact, etc.
    return { updated: true, patch: body };
  }
}
