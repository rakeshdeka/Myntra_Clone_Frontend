import { FiHeart } from "react-icons/fi";
import { Link } from "react-router-dom";
import { formatPrice } from "../../catalog";
import { useShopping } from "../../shopping";

export function ProductImage({ product, className, loading }) {
  return (
    <img className={className} src={product.imageUrl} alt={product.description} loading={loading}
      onError={(event) => {
        event.currentTarget.hidden = true;
        event.currentTarget.parentElement.dataset.imageUnavailable = "true";
      }} />
  );
}

export function ProductPrice({ product }) {
  return (
    <div className="product-price">
      <strong>{formatPrice(product.price)}</strong>
      <del>{formatPrice(product.originalPrice)}</del>
      <span>{product.discount}% off</span>
    </div>
  );
}

export default function ProductCard({ product, children }) {
  const { wishlist, toggleWishlist } = useShopping();
  const saved = wishlist.includes(product.id);
  return (
    <article className="product-card">
      <Link to={"/overview?id=" + product.id} className="product-image" aria-label={product.description}>
        <ProductImage product={product} loading="lazy" />
      </Link>
      <button className="product-save" type="button" aria-pressed={saved}
        aria-label={(saved ? "Remove from wishlist: " : "Save to wishlist: ") + product.description}
        onClick={() => toggleWishlist(product.id)}>
        <FiHeart fill={saved ? "currentColor" : "none"} />
      </button>
      <div className="product-copy">
        <h2><Link to={"/overview?id=" + product.id}>{product.brand}</Link></h2>
        <p>{product.description}</p>
        <ProductPrice product={product} />
        {children}
      </div>
    </article>
  );
}
