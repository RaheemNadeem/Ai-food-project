'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/components/cart-context';
import { formatMoney } from '@/lib/menu';
import { apiPost } from '@/lib/api';

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, subtotal, clear } = useCart();
  const deliveryFee = 199;
  const total = useMemo(() => subtotal + deliveryFee, [subtotal]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = lines.length > 0 && name.trim() && email.trim() && phone.trim() && address.trim() && !submitting;

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-2xl font-semibold tracking-tight">Checkout</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Enter details and place an order (API-backed).
        </p>
      </section>

      {lines.length === 0 ? (
        <div className="card p-6">
          <p className="text-sm text-zinc-600">Your cart is empty.</p>
          <div className="mt-4 flex gap-2">
            <Link href="/" className="btn-primary">
              Browse menu
            </Link>
            <Link href="/cart" className="btn-ghost">
              View cart
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 card p-6">
            <h2 className="text-lg font-semibold">Delivery</h2>
            <div className="mt-4 grid gap-3">
              <label className="grid gap-1">
                <span className="text-sm font-medium">Name</span>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Email</span>
                <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Phone</span>
                <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Address</span>
                <textarea
                  className="input min-h-24"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </label>

              {error ? <p className="text-sm text-red-600">{error}</p> : null}

              <button
                className="btn-primary mt-2"
                type="button"
                disabled={!canSubmit}
                onClick={async () => {
                  setError(null);
                  setSubmitting(true);
                  try {
                    const pickupAt = new Date(Date.now() + 30 * 60_000).toISOString();
                    const resp = await apiPost<{ order: { id: string } }>('/orders', {
                      restaurantId: 'sultan-food',
                      pickupAt,
                      paymentMethod: 'PAY_AT_PICKUP',
                      customer: {
                        email: email.trim(),
                        phone: phone.trim(),
                        name: name.trim(),
                      },
                      items: lines.map((l) => ({ menuItemId: l.id, quantity: l.qty })),
                      note: `Address: ${address.trim()}`,
                    });
                    clear();
                    router.push(`/order/${resp.order.id}`);
                  } catch (e) {
                    setError('Could not place order (API). Make sure the API is running on port 3001.');
                  } finally {
                    setSubmitting(false);
                  }
                }}
              >
                {submitting ? 'Placing…' : `Place order (${formatMoney(total)})`}
              </button>
              <p className="text-xs text-zinc-500">
                This now places a real order via the API (SQLite/Prisma).
              </p>
            </div>
          </div>

          <aside className="card p-6 h-fit">
            <h2 className="text-lg font-semibold">Summary</h2>
            <div className="mt-4 space-y-2">
              {lines.map((l) => (
                <div key={l.id} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">
                    {l.qty}× {l.name}
                  </span>
                  <span className="font-medium">{formatMoney(l.qty * l.price)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-zinc-200 pt-4 space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-600">Subtotal</span>
                <span className="font-semibold">{formatMoney(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-600">Delivery</span>
                <span className="font-semibold">{formatMoney(deliveryFee)}</span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm text-zinc-600">Total</span>
                <span className="text-lg font-semibold">{formatMoney(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
