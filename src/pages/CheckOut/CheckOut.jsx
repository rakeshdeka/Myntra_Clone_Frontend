import { Link, Outlet, useLocation } from "react-router-dom";
import Header from "../../components/Header/Header";

export default function Checkout() {
  const { pathname } = useLocation();
  const onBag = pathname.endsWith("/bag");

  return (
    <>
      <Header />
      <nav className="checkout-steps" aria-label="Checkout steps">
        <Link to="/checkout/bag" aria-current={onBag ? "step" : undefined}>Bag</Link>
        <span aria-current={onBag ? undefined : "step"}>Delivery</span>
      </nav>
      <Outlet />
    </>
  );
}
