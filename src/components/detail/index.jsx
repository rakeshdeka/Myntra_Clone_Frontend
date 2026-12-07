import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import Header from "../Header/Header";
import { ProductImage, ProductPrice } from "../ProductCard/ProductCard";
import { products } from "../../catalog";
import { useShopping } from "../../shopping";

export default function ProductDetail() {
  const [params] = useSearchParams();
  const id = params.get("id");
  const product = products.find((item) => String(item.id) === (id ?? "8"));

  return (
    <>
      <Header />
      <main className="store-page">
        <Link className="store-back" to="/product-list">All products</Link>
        {product ? <ProductDetails key={product.id} product={product} /> : (
          <div className="store-empty"><h1>Product unavailable</h1></div>
        )}
      </main>
    </>
  );
}

function ProductDetails({ product }) {
  const { addToBag, wishlist, toggleWishlist } = useShopping();
  const [added, setAdded] = useState(false);
  const saved = wishlist.includes(product.id);

  return (
    <div className="product-detail">
      <div className="product-image detail-image"><ProductImage product={product} /></div>
      <div className="detail-copy">
        <p className="detail-brand">{product.brand}</p>
        <h1>{product.description}</h1>
        <ProductPrice product={product} />
        <dl className="detail-specs">
          <div><dt>Category</dt><dd>{product.category}</dd></div>
          <div><dt>Available size</dt><dd>{product.size}</dd></div>
        </dl>
        <div className="detail-actions">
          <button className="store-button" onClick={() => { addToBag(product.id); setAdded(true); }}>Add to bag</button>
          <button className="store-button secondary" aria-pressed={saved} onClick={() => toggleWishlist(product.id)}>
            {saved ? "Wishlisted" : "Add to wishlist"}
          </button>
        </div>
        <p className="detail-status" role="status">
          {added && <>Added to bag. <Link to="/checkout/bag">View bag</Link></>}
        </p>
      </div>
    </div>
  );
}
