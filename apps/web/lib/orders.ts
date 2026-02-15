import type { CartLine } from '@/components/cart-context';

export type Order = {
  token: string;
  createdAt: string;
  status: 'placed' | 'prepping' | 'ready' | 'completed';
  customer: {
    name: string;
    phone: string;
    address: string;
  };
  lines: CartLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
};

const ORDERS_KEY = 'sultan.orders.v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveOrder(order: Order) {
  const all = safeParse<Record<string, Order>>(localStorage.getItem(ORDERS_KEY), {});
  all[order.token] = order;
  localStorage.setItem(ORDERS_KEY, JSON.stringify(all));
}

export function getOrder(token: string): Order | null {
  const all = safeParse<Record<string, Order>>(localStorage.getItem(ORDERS_KEY), {});
  return all[token] ?? null;
}

export function listOrders(): Order[] {
  const all = safeParse<Record<string, Order>>(localStorage.getItem(ORDERS_KEY), {});
  return Object.values(all).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function seedDemoOrders() {
  const existing = safeParse<Record<string, Order>>(localStorage.getItem(ORDERS_KEY), {});
  if (Object.keys(existing).length) return;

  const now = new Date();
  const mk = (n: number) => new Date(now.getTime() - n * 60_000).toISOString();

  const demo: Record<string, Order> = {
    A1B2C3: {
      token: 'A1B2C3',
      createdAt: mk(18),
      status: 'prepping',
      customer: { name: 'Sam', phone: '+44 7700 900123', address: '10 High Street' },
      lines: [{ id: 'falafel-bowl', name: 'Falafel Bowl', price: 1099, qty: 1 }],
      subtotal: 1099,
      deliveryFee: 199,
      total: 1298
    },
    K9L8M7: {
      token: 'K9L8M7',
      createdAt: mk(43),
      status: 'ready',
      customer: { name: 'Aisha', phone: '+44 7700 900456', address: '22 Market Road' },
      lines: [
        { id: 'chicken-shawarma-wrap', name: 'Chicken Shawarma Wrap', price: 899, qty: 2 },
        { id: 'baklava', name: 'Baklava', price: 499, qty: 1 }
      ],
      subtotal: 2297,
      deliveryFee: 199,
      total: 2496
    }
  };

  localStorage.setItem(ORDERS_KEY, JSON.stringify(demo));
}

export const STAFF_AUTH_KEY = 'sultan.staff.authed.v1';

export function isStaffAuthed(): boolean {
  return localStorage.getItem(STAFF_AUTH_KEY) === '1';
}

export function setStaffAuthed(value: boolean) {
  localStorage.setItem(STAFF_AUTH_KEY, value ? '1' : '0');
}
