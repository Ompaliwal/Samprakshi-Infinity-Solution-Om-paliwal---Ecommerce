import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaShoppingCart,
  FaUserCircle,
} from "react-icons/fa";

import {
  HiSearch,
  HiMenu,
  HiX,
} from "react-icons/hi";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import Cart from "./Cart";

const NAV_LINKS = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Products",
    path: "/products",
  },
  {
    label: "Categories",
    path: "/categories",
  },
];

const Navbar = () => {
  const { cart = [] } = useCart();

  const { user, logout } =
    useAuth();

  const [openCart, setOpenCart] =
    useState(false);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const totalItems = cart.reduce(
    (acc, item) =>
      acc + item.quantity,
    0
  );

  return (
    <>
      {/* Announcement */}

      <div className="bg-blue-600 text-white text-center py-2 text-sm">

        🚚 Free Shipping On Orders Above ₹999

      </div>

      {/* Navbar */}

      <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">

        <div className="max-w-7xl mx-auto px-6">

          <div className="h-20 flex items-center justify-between">

            {/* Logo */}

            <Link
              to="/"
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">

                S

              </div>

              <h1 className="text-2xl font-bold">
                ShopEase
              </h1>
            </Link>

            {/* Desktop Links */}

            <div className="hidden lg:flex items-center gap-6">

              {NAV_LINKS.map(
                (item) => (
                  <Link
                    key={
                      item.label
                    }
                    to={
                      item.path
                    }
                    className="font-medium text-slate-700 hover:text-blue-600"
                  >
                    {item.label}
                  </Link>
                )
              )}

            </div>

            {/* Search */}

            <div className="hidden md:block w-72">

              <div className="relative">

                <HiSearch
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 h-11 rounded-xl border border-slate-300"
                />

              </div>

            </div>

            {/* Right Side */}

            <div className="flex items-center gap-4">

              {/* User Section */}

              {user ? (
                <div className="hidden md:flex items-center gap-3">

                  <FaUserCircle
                    size={30}
                    className="text-blue-600"
                  />

                  <div>

                    <p className="font-semibold">
                      {user.name}
                    </p>

                    <button
                      onClick={
                        logout
                      }
                      className="text-red-500 text-sm"
                    >
                      Logout
                    </button>

                  </div>

                </div>
              ) : (
                <div className="hidden xl:flex items-center gap-3">

                  <Link
                    to="/login"
                    className="px-5 py-2 border rounded-xl"
                  >
                    Sign In
                  </Link>

                  <Link
                    to="/register"
                    className="px-5 py-2 bg-blue-600 text-white rounded-xl"
                  >
                    Register
                  </Link>

                </div>
              )}

              {/* Cart */}

              <button
                onClick={() =>
                  setOpenCart(true)
                }
                className="relative bg-blue-600 text-white w-11 h-11 rounded-xl flex items-center justify-center"
              >
                <FaShoppingCart />

                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">

                    {totalItems}

                  </span>
                )}
              </button>

              {/* Mobile Menu */}

              <button
                onClick={() =>
                  setMobileOpen(
                    !mobileOpen
                  )
                }
                className="lg:hidden"
              >
                {mobileOpen ? (
                  <HiX size={24} />
                ) : (
                  <HiMenu size={24} />
                )}
              </button>

            </div>

          </div>

        </div>

        {/* Mobile Menu */}

        {mobileOpen && (
          <div className="lg:hidden border-t">

            <div className="p-4 flex flex-col gap-3">

              {NAV_LINKS.map(
                (item) => (
                  <Link
                    key={
                      item.label
                    }
                    to={
                      item.path
                    }
                    onClick={() =>
                      setMobileOpen(
                        false
                      )
                    }
                  >
                    {item.label}
                  </Link>
                )
              )}

              {user ? (
                <>
                  <div className="font-medium">
                    {user.name}
                  </div>

                  <button
                    onClick={
                      logout
                    }
                    className="text-left text-red-500"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() =>
                      setMobileOpen(
                        false
                      )
                    }
                  >
                    Sign In
                  </Link>

                  <Link
                    to="/register"
                    onClick={() =>
                      setMobileOpen(
                        false
                      )
                    }
                  >
                    Register
                  </Link>
                </>
              )}

            </div>

          </div>
        )}

      </nav>

      {openCart && (
        <Cart
          closeCart={() =>
            setOpenCart(false)
          }
        />
      )}
    </>
  );
};

export default Navbar;