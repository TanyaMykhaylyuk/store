import Link from "next/link";
import type { Order } from "@store/types";

type OrderResponse = {
  data: Order | null;
};

async function getOrder(): Promise<Order | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
  const res = await fetch(`${apiUrl}/api/order`, { cache: "no-store" });

  if (!res.ok) {
    return null;
  }

  const json = (await res.json()) as OrderResponse;
  return json.data;
}

export default async function OrderPage() {
  const order = await getOrder();
  const items = order?.items ?? [];
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <main>
      <h1>Order placed</h1>
      {order === null ? (
        <p>No order yet</p>
      ) : (
        <>
          <p>
            {new Date(order.placedAt).toLocaleString("en-GB", {
              hour12: false,
            })}
          </p>
          <ul>
            {items.map((item) => (
              <li key={item.title}>
                {item.title} × {item.quantity} — {item.price}
              </li>
            ))}
          </ul>
          <p>{total}</p>
        </>
      )}
      <p>
        <Link href="/">Back</Link>
        {" · "}
        <Link href="/orders">Orders</Link>
      </p>
    </main>
  );
}
