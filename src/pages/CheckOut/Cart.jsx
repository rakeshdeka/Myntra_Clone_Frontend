import { Link } from "react-router-dom";
import { ProductImage, ProductPrice } from "../../components/ProductCard/ProductCard";
import { useShopping } from "../../shopping";
import BagSummary, { useBagItems } from "./BagSummary";

export default function Cart() {
  const items = useBagItems();
  const { setQuantity } = useShopping();

  return (
    <main className="store-page checkout-page">
      <h1>Shopping bag</h1>
      {items.length ? (
        <div className="checkout-layout">
          <ul className="bag-items">
            {items.map(({ id, product, quantity }) => (
              <li key={id} className="bag-item">
                <Link className="product-image" aria-label={product.description} to={"/overview?id=" + id}><ProductImage product={product} /></Link>
                <div>
                  <h2><Link to={"/overview?id=" + id}>{product.description}</Link></h2>
                  <p>{product.brand} · Size {product.size}</p>
                  <ProductPrice product={product} />
                  <div className="bag-controls">
                    <div className="quantity-control" role="group" aria-label={"Quantity for " + product.description}>
                      <button aria-label={"Decrease quantity of " + product.description} disabled={quantity <= 1}
                        onClick={() => setQuantity(id, quantity - 1)}>−</button>
                      <output aria-label="Quantity">{quantity}</output>
                      <button aria-label={"Increase quantity of " + product.description}
                        onClick={() => setQuantity(id, quantity + 1)}>+</button>
                    </div>
                    <button className="store-back" aria-label={"Remove " + product.description}
                      onClick={() => setQuantity(id, 0)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <BagSummary items={items}>
            <Link className="store-button w-full" to="/checkout/address">Continue to delivery</Link>
          </BagSummary>
        </div>
      ) : (
        <div className="store-empty">
          <h2>Your bag is empty</h2>
          <Link className="store-button" to="/product-list">Start shopping</Link>
        </div>
      )}
    </main>
  );
}
