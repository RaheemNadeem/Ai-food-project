import { Controller, Get, Param } from '@nestjs/common';
import { MenuService } from '../menu.service';

@Controller('restaurants/:restaurantId')
export class RestaurantController {
  constructor(private readonly menu: MenuService) {}

  @Get()
  getRestaurant(@Param('restaurantId') restaurantId: string) {
    return this.menu.getRestaurant(restaurantId);
  }

  @Get('hours')
  getHours(@Param('restaurantId') restaurantId: string) {
    return this.menu.getHours(restaurantId);
  }
}
