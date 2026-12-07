import { Link } from "react-router-dom";

const accountLinks = [
  { to: "/my/dashboard/orders", title: "Orders", description: "View the demo order history" },
  { to: "/wishlist", title: "Wishlist", description: "See what you saved" },
  { to: "/my/dashboard/myntra-credit", title: "Myntra Credit", description: "View the demo credit page" },
];

export default function Overview() {
  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-100 p-4">
        <h2 className="text-lg font-semibold">Account overview</h2>
        <Link className="store-back" to="/login">Sign in</Link>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {accountLinks.map(({ to, title, description }) => (
          <Link to={to} key={to} className="rounded-xl border bg-white p-4 hover:border-pink-600">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-gray-600">{description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
