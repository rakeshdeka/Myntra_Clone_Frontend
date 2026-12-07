import { NavLink, Outlet } from "react-router-dom";
import Header from "../../components/Header/Header";

const MyDash = () => {
  return (
    <div>
      <Header />
      <div className="min-h-screen flex justify-center items-start p-3 sm:p-6">
        <div className="w-full max-w-5xl bg-white p-3 sm:p-8">
          <div className="flex items-center justify-between border-b border-slate-100 py-3">
            <div className="flex items-center gap-4">
              <div>
                <h3 className="text-base font-semibold">Account</h3>
                <p className="text-gray-600 text-xs">Demo account</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row">
            {/* Sidebar */}
            <div className="w-full border-b md:w-1/4 md:border-r md:border-b-0 md:pr-6 py-4">
              <ul className="space-y-4 text-sm">
                <li>
                  <NavLink
                    to="/my/dashboard/overview"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Overview
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/orders"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Orders & Returns
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/coupons"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Coupons
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/myntra-credit"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Myntra Credit
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/myncash"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    MynCash
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/profile"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Profile
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/saved-cards"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Saved Cards
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/saved-upi"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Saved UPI
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/saved-wallets-bnpl"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Saved Wallets/BNPL
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my/dashboard/addresses"
                    className={({ isActive }) =>
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }
                  >
                    Addresses
                  </NavLink>
                </li>
                <li className="text-gray-600">Myntra Insider</li>
                <li className="text-gray-600">Delete Account</li>
              </ul>
            </div>
            {/* Main Content */}
            <div className="w-full min-w-0 md:w-3/4 md:pl-6 py-4">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyDash;
