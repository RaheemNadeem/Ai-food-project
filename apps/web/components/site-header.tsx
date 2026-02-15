'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/components/cart-context';

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={
        'rounded-xl px-3 py-2 text-sm font-medium transition ' +
        (active ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100')
      }
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200/60 bg-zinc-50/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Sultan Food
          </Link>
          <span className="hidden text-sm text-zinc-500 md:inline">Demo ordering flow</span>
        </div>
        <nav className="flex items-center gap-1">
          <NavLink href="/" label="Menu" />
          <NavLink href="/cart" label={`Cart${count ? ` (${count})` : ''}`} />
          <NavLink href="/staff/login" label="Staff" />
        </nav>
      </div>
    </header>
  );
}
