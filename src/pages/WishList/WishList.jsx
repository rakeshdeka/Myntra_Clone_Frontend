import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import ProductCard from "../../components/ProductCard/ProductCard";
import { products } from "../../catalog";
import { useShopping } from "../../shopping";

export default function WishList() {
  const { wishlist, addToBag } = useShopping();
  const saved = wishlist.map((id) => products.find((product) => product.id === id)).filter(Boolean);

  return (
    <>
      <Header />
      <main className="store-page">
        <div className="catalog-heading">
          <div><h1>My wishlist</h1><p role="status">{saved.length} {saved.length === 1 ? "item" : "items"}</p></div>
          <Link className="store-back" to="/checkout/bag">View bag</Link>
        </div>
        {saved.length ? (
          <div className="product-grid wishlist-grid">
            {saved.map((product) => (
              <ProductCard key={product.id} product={product}>
                <button className="store-button secondary w-full mt-3" onClick={() => addToBag(product.id, true)}>
                  Move to bag
                </button>
              </ProductCard>
            ))}
          </div>
        ) : (
          <div className="store-empty">
            <h2>Your wishlist is empty</h2>
            <Link className="store-button" to="/product-list">Explore products</Link>
          </div>
        )}
      </main>
    </>
  );
}
