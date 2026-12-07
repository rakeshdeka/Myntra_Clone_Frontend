import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import BagSummary, { useBagItems } from "./BagSummary";
import { useShopping } from "../../shopping";
import { demoContact } from "../../demoContact";

export default function CheckoutAddress() {
  const items = useBagItems();
  const { name, address } = demoContact;
  const { clearBag } = useShopping();
  const [complete, setComplete] = useState(false);

  if (complete) {
    return (
      <main className="store-page checkout-page">
        <div className="store-empty" role="status">
          <h1>Demo checkout complete</h1>
          <p>No payment was taken and no order was sent.</p>
          <Link className="store-button" to="/product-list">Continue shopping</Link>
        </div>
      </main>
    );
  }

  if (!items.length) return <Navigate to="/checkout/bag" replace />;

  function submit(event) {
    event.preventDefault();
    clearBag();
    setComplete(true);
  }

  return (
    <main className="store-page checkout-page">
      <h1>Delivery details</h1>
      <div className="checkout-layout">
        <form className="address-form" id="delivery-form" onSubmit={submit}>
          <p>This demo checkout is prefilled with sample details.</p>
          <label>Full name<input name="name" defaultValue={name} required pattern=".*\S.*" maxLength={100} /></label>
          <label>Street address<textarea name="address" defaultValue={address.street + ", " + address.unit} required maxLength={200} rows={3} /></label>
          <div className="address-fields">
            <label>City<input name="city" defaultValue={address.city} required pattern=".*\S.*" maxLength={80} /></label>
            <label>PIN code<input name="postal-code" defaultValue={address.pinCode} required inputMode="numeric" pattern="[1-9][0-9]{5}"
              maxLength={6} title="Enter a six-digit Indian PIN code" /></label>
          </div>
        </form>
        <BagSummary items={items}>
          <button className="store-button w-full" type="submit" form="delivery-form">Complete demo checkout</button>
        </BagSummary>
      </div>
    </main>
  );
}
