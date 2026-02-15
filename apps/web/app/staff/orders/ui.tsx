'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatMoney } from '@/lib/menu';
import { isStaffAuthed, listOrders, seedDemoOrders, setStaffAuthed, type Order } from '@/lib/orders';

function StatusPill({ status }: { status: Order['status'] }) {
  const cls =
    status === 'ready'
      ? 'bg-emerald-100 text-emerald-900'
      : status === 'prepping'
        ? 'bg-amber-100 text-amber-900'
        : status === 'completed'
          ? 'bg-zinc-200 text-zinc-800'
          : 'bg-blue-100 text-blue-900';
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${cls}`}>{status}</span>;
}

export function StaffOrdersClient() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isStaffAuthed()) {
      router.replace('/staff/login');
      return;
    }
    seedDemoOrders();
    setOrders(listOrders());
  }, [router]);

  const totalOrders = orders.length;
  const revenue = useMemo(() => orders.reduce((acc, o) => acc + o.total, 0), [orders]);

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Staff / Orders</h1>
            <p className="mt-1 text-sm text-zinc-600">
              Demo dashboard backed by localStorage.
            </p>
          </div>
          <button
            className="btn-ghost"
            type="button"
            onClick={() => {
              setStaffAuthed(false);
              router.push('/');
            }}
          >
            Sign out
          </button>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4">
            <div className="text-xs text-zinc-500">Orders</div>
            <div className="mt-1 text-xl font-semibold">{totalOrders}</div>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4">
            <div className="text-xs text-zinc-500">Revenue (demo)</div>
            <div className="mt-1 text-xl font-semibold">{formatMoney(revenue)}</div>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4">
            <div className="text-xs text-zinc-500">Quick links</div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Link className="btn-ghost" href="/">
                Menu
              </Link>
              <Link className="btn-ghost" href="/cart">
                Cart
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-100 p-4">
          <h2 className="text-sm font-semibold">Recent</h2>
          <button
            className="btn-ghost"
            type="button"
            onClick={() => setOrders(listOrders())}
          >
            Refresh
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="p-6 text-sm text-zinc-600">No orders yet.</div>
        ) : (
          <div className="divide-y divide-zinc-100">
            {orders.map((o) => (
              <div key={o.token} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="font-semibold">{o.customer.name}</div>
                      <StatusPill status={o.status} />
                    </div>
                    <div className="mt-1 text-xs text-zinc-500">
                      Token <span className="font-mono">{o.token}</span> • {new Date(o.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-semibold">{formatMoney(o.total)}</div>
                    <Link className="btn-primary" href={`/order/${o.token}`}>
                      View
                    </Link>
                  </div>
                </div>
                <div className="mt-2 text-sm text-zinc-600">
                  {o.lines.map((l) => `${l.qty}× ${l.name}`).join(' • ')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-zinc-500">
        Note: This page seeds demo orders the first time you open it.
      </p>
    </div>
  );
}
