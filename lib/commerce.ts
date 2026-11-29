import {
  shippingCost,
  visible,
  type Data,
  type Payment,
  type Shipping,
} from "./model";
import { demoProvider } from "./payment";
export function setQuantity(d: Data, id: string, variant: string, qty: number) {
  const p = d.products.find((p) => p.id === id),
    old = d.cart.find((l) => l.product === id && l.variant === variant);
  if (qty === 0) {
    d.cart = d.cart.filter((l) => l !== old);
    return;
  }
  if (!p || !visible(p) || !p.variants.includes(variant))
    throw Error("Dit artikel is niet meer beschikbaar.");
  const other = d.cart
    .filter((l) => l.product === id && l !== old)
    .reduce((s, l) => s + l.qty, 0);
  if (!Number.isInteger(qty) || qty < 1 || qty + other > p.stock)
    throw Error("Dit aantal is niet op voorraad. Kies een lager aantal.");
  if (old) old.qty = qty;
  else d.cart.push({ product: id, variant, qty });
}
export async function checkout(d: Data, shipping: Shipping, outcome: Payment) {
  if (!d.cart.length) throw Error("Je winkelwagen is leeg.");
  const lines = d.cart.map((l) => {
    setQuantity(d, l.product, l.variant, l.qty);
    const p = d.products.find((p) => p.id === l.product)!;
    return { ...l, name: p.name, price: p.price };
  });
  const id = "MW-" + crypto.randomUUID().slice(0, 8).toUpperCase();
  const fee = shippingCost(shipping);
  const total = lines.reduce((sum, line) => sum + line.price * line.qty, fee);
  const { status: payment, reference } = await demoProvider(
    outcome,
  ).createPayment({ orderId: id, amountInCents: total, currency: "EUR" });
  if (payment === "Mislukt" || payment === "Geannuleerd")
    return { payment, id: "" };
  for (const l of lines)
    d.products.find((p) => p.id === l.product)!.stock -= l.qty;
  d.orders.unshift({
    id,
    date: new Date().toISOString(),
    lines,
    shipping,
    fee,
    total,
    paymentReference: reference,
    payment,
    status: "Nieuw",
  });
  d.cart = [];
  d.lastOrder = id;
  return { payment, id };
}
