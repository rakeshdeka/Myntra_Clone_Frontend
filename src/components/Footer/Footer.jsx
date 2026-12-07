import { Link } from "react-router-dom";
import { departments, products } from "../../catalog";

const categories = [...new Set(products.map((product) => product.category))].sort();

export default function Footer() {
  return (
    <footer className="border-t border-[#e8e1e6] bg-white px-4 py-8 sm:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 sm:grid-cols-3">
        <nav aria-label="Departments">
          <h2 className="mb-3 font-bold">Departments</h2>
          <ul className="space-y-2 text-sm">
            {Object.entries(departments).map(([slug, name]) => (
              <li key={slug}><Link className="hover:underline" to={"/shop/" + slug}>{name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Product categories">
          <h2 className="mb-3 font-bold">Product categories</h2>
          <ul className="space-y-2 text-sm">
            {categories.map((name) => (
              <li key={name}>
                <Link className="hover:underline" to={"/product-list?" + new URLSearchParams({ q: name })}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Store and account">
          <h2 className="mb-3 font-bold">Store and account</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:underline" to="/about">About</Link></li>
            <li><Link className="hover:underline" to="/my/dashboard">Profile</Link></li>
            <li><Link className="hover:underline" to="/wishlist">Wishlist</Link></li>
            <li><Link className="hover:underline" to="/checkout/bag">Shopping bag</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
