import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import type { OrderStatus } from '../../orders.types';

export class TransitionOrderDto {
  @IsEnum(['DRAFT', 'PLACED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'])
  toStatus!: OrderStatus;
}

export class RefundOrderDto {
  @IsInt()
  @Min(1)
  amount!: number;

  @IsOptional()
  @IsString()
  reason?: string;
}
