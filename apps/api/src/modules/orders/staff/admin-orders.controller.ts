import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/roles.decorator';
import { OrdersService } from '../orders.service';
import type { OrderStatus } from '../orders.types';
import { RefundOrderDto, TransitionOrderDto } from './dto/admin-orders.dto';

@Controller('admin/orders')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('STAFF', 'ADMIN')
export class AdminOrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  list(
    @Query('status') status?: OrderStatus,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.orders.listAdmin({ status, from, to });
  }

  @Post(':orderId/transition')
  async transition(@Param('orderId') orderId: string, @Body() dto: TransitionOrderDto) {
    const order = await this.orders.transition(orderId, dto.toStatus);
    return { order: { id: order.id, status: order.status } };
  }

  @Post(':orderId/refund')
  refund(@Param('orderId') orderId: string, @Body() dto: RefundOrderDto) {
    const refund = this.orders.refund(orderId, dto.amount);
    return { refund };
  }
}
