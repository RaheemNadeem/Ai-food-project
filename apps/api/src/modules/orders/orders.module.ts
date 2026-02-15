import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { MenuModule } from '../menu/menu.module';
import { OrdersController } from './public/orders.controller';
import { MeOrdersController } from './public/me-orders.controller';
import { WebhooksController } from './public/webhooks.controller';
import { AdminOrdersController } from './staff/admin-orders.controller';
import { OrdersService } from './orders.service';

@Module({
  imports: [AuthModule, MenuModule],
  controllers: [OrdersController, MeOrdersController, WebhooksController, AdminOrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}
