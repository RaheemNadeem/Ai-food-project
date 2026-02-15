'use client';

import { useMemo } from 'react';
import { MENU } from '@/lib/menu';
import { useCart } from '@/components/cart-context';

export function AddToCartButton({ itemId }: { itemId: string }) {
  const { addItem } = useCart();
  const item = useMemo(() => MENU.find((m) => m.id === itemId), [itemId]);

  if (!item) return null;

  return (
    <button
      className="btn-primary"
      onClick={() => addItem(item, 1)}
      type="button"
    >
      Add
    </button>
  );
}
