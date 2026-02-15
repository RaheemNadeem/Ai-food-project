import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '../../prisma';
import { MenuService } from '../menu/menu.service';
import type { CreateOrderInput, Order, OrderStatus, Quote } from './orders.types';

@Injectable()
export class OrdersService {
  constructor(private readonly menu: MenuService) {}

  private readonly currency = 'USD';

  async quote(input: { restaurantId: string; pickupAt: string; items: { menuItemId: string; quantity: number }[] }): Promise<Quote> {
    const menu = await this.menu.getMenu(input.restaurantId);
    const byId = new Map(menu.items.map((i: any) => [i.id, i]));

    let subtotal = 0;
    for (const line of input.items) {
      const item = byId.get(line.menuItemId);
      if (!item) throw new NotFoundException(`Menu item not found: ${line.menuItemId}`);
      subtotal += item.price * line.quantity;
    }

    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;

    return {
      subtotal,
      tax,
      total,
      currency: this.currency,
      validatedPickupAt: input.pickupAt,
    };
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    const q = await this.quote({ restaurantId: input.restaurantId, pickupAt: input.pickupAt, items: input.items });

    const toStatus: OrderStatus = input.paymentMethod === 'STRIPE' ? 'DRAFT' : 'PLACED';

    const menu = await this.menu.getMenu(input.restaurantId);
    const byId = new Map(menu.items.map((i: any) => [i.id, i]));

    const created = await prisma.order.create({
      data: {
        status: toStatus as any,
        customerName: input.customer.name ?? null,
        notes: input.note ?? null,
        statusEvents: {
          create: {
            fromStatus: null,
            toStatus: toStatus as any,
          },
        },
        items: {
          create: input.items.map((line) => {
            const item = byId.get(line.menuItemId);
            if (!item) throw new NotFoundException(`Menu item not found: ${line.menuItemId}`);
            return {
              menuItemId: line.menuItemId,
              nameSnapshot: item.name,
              basePriceCents: item.price,
              quantity: line.quantity,
            };
          }),
        },
      },
      include: { items: true },
    });

    return {
      id: created.id,
      status: created.status as any,
      restaurantId: input.restaurantId,
      pickupAt: input.pickupAt,
      subtotal: q.subtotal,
      tax: q.tax,
      total: q.total,
      currency: q.currency,
      customerEmail: input.customer.email,
    };
  }

  async getOrder(orderId: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: { include: { modifiers: true } },
        statusEvents: { orderBy: { changedAt: 'asc' } },
      },
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async listAdmin(filters: { status?: OrderStatus; from?: string; to?: string }) {
    const where: any = {};
    if (filters.status) where.status = filters.status;

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: { items: true },
    });

    return { orders, nextCursor: null };
  }

  async transition(orderId: string, toStatus: OrderStatus) {
    const order = await this.getOrder(orderId);

    const from = order.status as any as OrderStatus;

    const allowed: Record<OrderStatus, OrderStatus[]> = {
      DRAFT: ['PLACED', 'CANCELLED'],
      PLACED: ['PREPARING', 'CANCELLED'],
      PREPARING: ['READY', 'CANCELLED'],
      READY: ['COMPLETED'],
      COMPLETED: [],
      CANCELLED: [],
    };

    if (!allowed[from].includes(toStatus)) {
      throw new ConflictException(`Invalid transition ${from} -> ${toStatus}`);
    }

    await prisma.orderStatusEvent.create({
      data: {
        orderId,
        fromStatus: from as any,
        toStatus: toStatus as any,
      },
    });

    const updated = await prisma.order.update({ where: { id: orderId }, data: { status: toStatus as any } });
    return updated;
  }

  async cancel(orderId: string) {
    const order = await this.getOrder(orderId);
    if (order.status === 'COMPLETED') {
      throw new ConflictException('Cannot cancel completed order');
    }
    return this.transition(orderId, 'CANCELLED');
  }

  refund(_orderId: string, _amount: number) {
    // Placeholder: Stripe integration later
    return { status: 'PENDING', provider: 'STRIPE' as const };
  }
}
