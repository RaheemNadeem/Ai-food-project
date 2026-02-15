import { Controller, Post, Headers } from '@nestjs/common';

@Controller('webhooks')
export class WebhooksController {
  @Post('stripe')
  stripeWebhook(@Headers('stripe-signature') _sig?: string) {
    // TODO: verify Stripe-Signature and process events idempotently.
    return { received: true };
  }
}
