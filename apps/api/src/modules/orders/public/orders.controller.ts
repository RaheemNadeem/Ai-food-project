import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { OrdersService } from '../orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { QuoteDto } from './dto/quote.dto';
import { StripeCheckoutSessionDto } from './dto/stripe-checkout.dto';
import { CancelOrderDto } from './dto/cancel-order.dto';

@Controller()
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Post('orders/quote')
  quote(@Body() dto: QuoteDto) {
    return this.orders.quote(dto);
  }

  @Post('orders')
  async create(@Body() dto: CreateOrderDto) {
    const order = await this.orders.createOrder(dto);
    return { order };
  }

  @Post('orders/:orderId/stripe/checkout-session')
  async stripeCheckout(@Param('orderId') orderId: string, @Body() _dto: StripeCheckoutSessionDto) {
    // Placeholder for Stripe integration
    await this.orders.getOrder(orderId);
    return { checkoutSessionId: `cs_${Date.now()}`, url: 'https://checkout.stripe.com/...' };
  }

  @Get('orders/:orderId')
  async get(@Param('orderId') orderId: string, @Query('token') _token?: string) {
    const order = await this.orders.getOrder(orderId);
    // Placeholder response shape (pickupAt/totals will be stored later)
    return {
      id: order.id,
      status: order.status,
      pickupAt: null,
      items: order.items.map((i: any) => ({
        id: i.id,
        name: i.nameSnapshot,
        quantity: i.quantity,
        basePriceCents: i.basePriceCents,
      })),
      subtotal: null,
      tax: null,
      total: null,
      currency: 'USD',
    };
  }

  @Post('orders/:orderId/cancel')
  async cancel(@Param('orderId') orderId: string, @Body() _dto: CancelOrderDto) {
    const order = await this.orders.cancel(orderId);
    return { order: { id: order.id, status: order.status } };
  }
}
