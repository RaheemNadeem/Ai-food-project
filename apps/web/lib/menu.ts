export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number; // in cents
  tags?: string[];
};

export const MENU: MenuItem[] = [
  {
    id: 'chicken-shawarma-wrap',
    name: 'Chicken Shawarma Wrap',
    description: 'Garlic sauce, pickles, fries, wrapped fresh.',
    price: 899,
    tags: ['popular']
  },
  {
    id: 'falafel-bowl',
    name: 'Falafel Bowl',
    description: 'Hummus, salad, tahini, and warm pita on the side.',
    price: 1099,
    tags: ['vegan']
  },
  {
    id: 'kofta-plate',
    name: 'Kofta Plate',
    description: 'Seasoned beef kofta, rice, salad, and sauces.',
    price: 1399
  },
  {
    id: 'baklava',
    name: 'Baklava',
    description: 'Flaky pastry with nuts and honey syrup.',
    price: 499
  }
];

export function formatMoney(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(cents / 100);
}
