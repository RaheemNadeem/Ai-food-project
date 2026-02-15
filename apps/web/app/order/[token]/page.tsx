import { OrderClient } from './ui';

export default async function OrderPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <OrderClient token={token} />;
}
