import { Controller, Get, Param } from '@nestjs/common';
import { MenuService } from '../menu.service';

@Controller('restaurants/:restaurantId/menu')
export class MenuController {
  constructor(private readonly menu: MenuService) {}

  @Get()
  getMenu(@Param('restaurantId') restaurantId: string) {
    return this.menu.getMenu(restaurantId);
  }
}
