import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { MenuController } from './public/menu.controller';
import { AdminMenuController } from './staff/admin-menu.controller';
import { RestaurantController } from './public/restaurant.controller';
import { AdminRestaurantController } from './staff/admin-restaurant.controller';
import { MenuService } from './menu.service';

@Module({
  imports: [AuthModule],
  controllers: [RestaurantController, MenuController, AdminMenuController, AdminRestaurantController],
  providers: [MenuService],
  exports: [MenuService],
})
export class MenuModule {}
