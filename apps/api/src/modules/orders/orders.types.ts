export type OrderStatus =
  | 'DRAFT'
  | 'PLACED'
  | 'PREPARING'
  | 'READY'
  | 'COMPLETED'
  | 'CANCELLED';

export type OrderLineInput = {
  menuItemId: string;
  quantity: number;
  modifierOptionIds?: string[];
};

export type CreateOrderInput = {
  restaurantId: string;
  pickupAt: string;
  paymentMethod: 'STRIPE' | 'PAY_AT_PICKUP';
  customer: { email: string; phone?: string; name?: string };
  items: OrderLineInput[];
  note?: string;
};

export type Order = {
  id: string;
  status: OrderStatus;
  restaurantId: string;
  pickupAt: string;
  subtotal: number;
  tax: number;
  total: number;
  currency: string;
  customerEmail: string;
};

export type Quote = {
  subtotal: number;
  tax: number;
  total: number;
  currency: string;
  validatedPickupAt: string;
};
