import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { FiHeart, FiUser } from "react-icons/fi";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { departments } from "../../catalog";
import { useShopping } from "../../shopping";

export default function Header() {
  const [params] = useSearchParams();
  const query = params.get("q") ?? "";
  return <StoreHeader key={query} query={query} />;
}

function StoreHeader({ query }) {
  const [search, setSearch] = useState(query);
  const navigate = useNavigate();
  const { bag, wishlist } = useShopping();
  const count = bag.reduce((total, item) => total + item.quantity, 0);

  function submitSearch(event) {
    event.preventDefault();
    const term = search.trim();
    navigate(term ? "/product-list?" + new URLSearchParams({ q: term }) : "/product-list");
  }

  return (
    <header className="store-header">
      <Link to="/" className="store-logo" aria-label="Myntra home">M<span>.</span></Link>
      <nav className="store-nav" aria-label="Shop departments">
        {Object.entries(departments).map(([slug, label]) => (
          <NavLink key={slug} to={"/shop/" + slug}>{label}</NavLink>
        ))}
      </nav>
      <form className="store-search" role="search" onSubmit={submitSearch}>
        <input type="search" aria-label="Search products and brands" placeholder="Search products and brands"
          value={search} onChange={(event) => setSearch(event.target.value)} />
        <button aria-label="Search"><FaSearch /></button>
      </form>
      <nav className="store-actions" aria-label="Account and shopping">
        <Link to="/my/dashboard"><FiUser /><span>Profile</span></Link>
        <Link to="/wishlist"><FiHeart /><span>Wishlist{wishlist.length > 0 && " (" + wishlist.length + ")"}</span></Link>
        <Link to="/checkout/bag"><HiOutlineShoppingBag /><span>Bag{count > 0 && " (" + count + ")"}</span></Link>
      </nav>
    </header>
  );
}
