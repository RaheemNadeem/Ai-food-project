import { formatMoney } from '@/lib/menu';
import { AddToCartButton } from '@/components/add-to-cart-button';
import { apiGet } from '@/lib/api';

type ApiMenu = {
  categories: { id: string; name: string }[];
  items: { id: string; name: string; description: string | null; price: number; categoryId: string }[];
};

export default async function MenuPage() {
  let data: ApiMenu | null = null;
  try {
    data = await apiGet<ApiMenu>('/restaurants/sultan-food/menu');
  } catch {
    data = null;
  }

  const items = data?.items ?? [];

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-2xl font-semibold tracking-tight">Menu</h1>
        <p className="mt-1 text-sm text-zinc-600">Add items to your cart and run through checkout.</p>
        {data ? null : (
          <p className="mt-2 text-xs text-amber-700">
            (API not reachable — showing nothing. Start the API: <span className="font-mono">apps/api</span> on port 3001)
          </p>
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                </div>
                {item.description ? <p className="mt-1 text-sm text-zinc-600">{item.description}</p> : null}
              </div>
              <div className="shrink-0 text-right">
                <div className="text-sm font-semibold">{formatMoney(item.price)}</div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="text-xs text-zinc-500">Estimated prep: 15–25 min</div>
              <AddToCartButton itemId={item.id} />
            </div>
          </div>
        ))}

        {items.length === 0 ? (
          <div className="card p-6 text-sm text-zinc-600">No menu items yet.</div>
        ) : null}
      </div>
    </div>
  );
}
