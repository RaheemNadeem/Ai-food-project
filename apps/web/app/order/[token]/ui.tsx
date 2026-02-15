'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { formatMoney } from '@/lib/menu';
import { apiGet } from '@/lib/api';

type ApiOrder = {
  id: string;
  status: 'DRAFT' | 'PLACED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
  items: { id: string; name: string; quantity: number; basePriceCents: number }[];
  currency: string;
};

const STATUS_LABEL: Record<ApiOrder['status'], string> = {
  DRAFT: 'Draft',
  PLACED: 'Order placed',
  PREPARING: 'Preparing',
  READY: 'Ready',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

export function OrderClient({ token }: { token: string }) {
  const [order, setOrder] = useState<ApiOrder | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setError(null);
    apiGet<ApiOrder>(`/orders/${token}`)
      .then((o) => {
        if (!mounted) return;
        setOrder(o);
      })
      .catch(() => {
        if (!mounted) return;
        setError('Order not found (API).');
        setOrder(null);
      });
    return () => {
      mounted = false;
    };
  }, [token]);

  const subtotal = useMemo(() => {
    if (!order) return 0;
    return order.items.reduce((acc, i) => acc + i.basePriceCents * i.quantity, 0);
  }, [order]);

  const total = subtotal; // pickup-only MVP: no fees/tax yet

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Order</h1>
            <p className="mt-1 text-sm text-zinc-600">
              Order ID <span className="font-mono">{token}</span>
            </p>
          </div>
          <Link href="/" className="btn-ghost">
            Back to menu
          </Link>
        </div>
      </section>

      {!order ? (
        <div className="card p-6">
          <p className="text-sm text-zinc-600">{error ?? 'Loading…'}</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 card p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm text-zinc-600">Status</div>
              <div className="text-sm font-semibold">{STATUS_LABEL[order.status]}</div>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold">Items</h2>
              <div className="mt-3 divide-y divide-zinc-100 rounded-xl border border-zinc-100">
                {order.items.map((l) => (
                  <div key={l.id} className="flex items-center justify-between p-4 text-sm">
                    <div className="text-zinc-700">
                      {l.quantity}× {l.name}
                    </div>
                    <div className="font-medium">{formatMoney(l.quantity * l.basePriceCents)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="card p-6 h-fit space-y-4">
            <div>
              <h2 className="text-lg font-semibold">Summary</h2>
              <p className="mt-2 text-sm text-zinc-600">Order ID: <span className="font-mono">{order.id}</span></p>
            </div>

            <div className="border-t border-zinc-200 pt-4 space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-600">Subtotal</span>
                <span className="font-semibold">{formatMoney(subtotal)}</span>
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
