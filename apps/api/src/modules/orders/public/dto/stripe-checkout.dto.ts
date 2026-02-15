import { IsString, MinLength } from 'class-validator';

export class StripeCheckoutSessionDto {
  @IsString()
  @MinLength(1)
  successUrl!: string;

  @IsString()
  @MinLength(1)
  cancelUrl!: string;
}
