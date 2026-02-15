import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/components/cart-context';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Sultan Food',
  description: 'Minimal demo ordering app'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <SiteHeader />
          <main className="container py-8">{children}</main>
          <footer className="border-t border-zinc-200/60 py-10">
            <div className="container text-sm text-zinc-500">
              <p>
                Placeholder app scaffold. Payments/fulfillment are not implemented.
              </p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
