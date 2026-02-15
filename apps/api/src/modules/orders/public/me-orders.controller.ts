import { Controller, Get } from '@nestjs/common';

@Controller('me/orders')
export class MeOrdersController {
  @Get()
  listMine() {
    // Placeholder: customer auth not implemented.
    return { orders: [], nextCursor: null };
  }
}
