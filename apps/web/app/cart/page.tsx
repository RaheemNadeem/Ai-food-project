'use client';

import Link from 'next/link';
import { useCart } from '@/components/cart-context';
import { formatMoney } from '@/lib/menu';

export default function CartPage() {
  const { lines, subtotal, setQty, removeItem, clear } = useCart();

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Cart</h1>
            <p className="mt-1 text-sm text-zinc-600">Review your items before checkout.</p>
          </div>
          {lines.length ? (
            <button className="btn-ghost" onClick={clear} type="button">
              Clear
            </button>
          ) : null}
        </div>
      </section>

      {lines.length === 0 ? (
        <div className="card p-6">
          <p className="text-sm text-zinc-600">Your cart is empty.</p>
          <div className="mt-4">
            <Link href="/" className="btn-primary">
              Browse menu
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-3">
            {lines.map((l) => (
              <div key={l.id} className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-semibold">{l.name}</div>
                    <div className="mt-1 text-sm text-zinc-600">
                      {formatMoney(l.price)} each
                    </div>
                  </div>
                  <button
                    className="btn-ghost"
                    onClick={() => removeItem(l.id)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      className="btn-ghost"
                      onClick={() => setQty(l.id, l.qty - 1)}
                      type="button"
                    >
                      −
                    </button>
                    <div className="min-w-10 text-center text-sm font-medium">{l.qty}</div>
                    <button
                      className="btn-ghost"
                      onClick={() => setQty(l.id, l.qty + 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-sm font-semibold">{formatMoney(l.qty * l.price)}</div>
                </div>
              </div>
            ))}
          </div>

          <aside className="card p-6 h-fit">
            <h2 className="text-lg font-semibold">Summary</h2>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-zinc-600">Subtotal</span>
              <span className="font-semibold">{formatMoney(subtotal)}</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-sm">
              <span className="text-zinc-600">Delivery</span>
              <span className="font-semibold">{formatMoney(199)}</span>
            </div>
            <div className="mt-4 border-t border-zinc-200 pt-4 flex items-center justify-between">
              <span className="text-sm text-zinc-600">Total</span>
              <span className="text-lg font-semibold">{formatMoney(subtotal + 199)}</span>
            </div>
            <Link href="/checkout" className="btn-primary mt-5 w-full">
              Checkout
            </Link>
            <p className="mt-3 text-xs text-zinc-500">
              Demo only — no payments processed.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
