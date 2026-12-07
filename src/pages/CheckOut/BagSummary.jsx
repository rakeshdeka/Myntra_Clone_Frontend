import { formatPrice, products } from "../../catalog";
import { useShopping } from "../../shopping";

export function useBagItems() {
  const { bag } = useShopping();
  return bag.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return product ? [{ ...item, product }] : [];
  });
}

export default function BagSummary({ items, children }) {
  const totals = items.reduce((sum, { product, quantity }) => ({
    count: sum.count + quantity,
    mrp: sum.mrp + product.originalPrice * quantity,
    price: sum.price + product.price * quantity,
  }), { count: 0, mrp: 0, price: 0 });

  return (
    <aside className="order-summary">
      <h2>Order summary</h2>
      <dl>
        <div><dt>Items</dt><dd>{totals.count}</dd></div>
        <div><dt>Total MRP</dt><dd>{formatPrice(totals.mrp)}</dd></div>
        <div><dt>Discount</dt><dd>−{formatPrice(totals.mrp - totals.price)}</dd></div>
        <div><dt>Subtotal</dt><dd>{formatPrice(totals.price)}</dd></div>
      </dl>
      {children}
    </aside>
  );
}
