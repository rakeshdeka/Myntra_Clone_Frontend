import { Link } from "react-router-dom";
import Header from "../../Header/Header";

export default function Login() {
  return (
    <>
      <Header />
      <main className="store-page checkout-page">
        <div className="store-empty">
          <h1>Sign-in is unavailable in this demo</h1>
          <p>You can browse and save products on this device.</p>
          <Link className="store-button" to="/my/dashboard">View demo account</Link>
        </div>
      </main>
    </>
  );
}
