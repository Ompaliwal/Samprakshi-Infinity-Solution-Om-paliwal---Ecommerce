import { FaTimes } from "react-icons/fa";

import { useCart } from "../context/CartContext";

import CartItem from "./CartItem";

const Cart = ({ closeCart }) => {
  const {
    cart,
    totalAmount,
  } = useCart();

  return (
    <div className="fixed inset-0 z-[100]">

      {/* Overlay */}

      <div
        className="absolute inset-0 bg-black/40"
        onClick={closeCart}
      />

      {/* Drawer */}

      <div className="absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl flex flex-col">

        {/* Header */}

        <div className="p-5 border-b flex justify-between items-center">

          <h2 className="text-2xl font-bold">
            Shopping Cart
          </h2>

          <button
            onClick={closeCart}
          >
            <FaTimes size={22} />
          </button>

        </div>

        {/* Cart Items */}

        <div className="flex-1 overflow-y-auto p-4">

          {cart.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center">

              <div className="text-6xl mb-4">
                🛒
              </div>

              <h3 className="text-xl font-semibold mb-2">
                Cart is Empty
              </h3>

              <p className="text-gray-500">
                Add products to continue shopping
              </p>

            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item._id}
                item={item}
              />
            ))
          )}

        </div>

        {/* Footer */}

        {cart.length > 0 && (
          <div className="border-t p-5">

            <div className="flex justify-between mb-5">

              <span className="font-semibold text-lg">
                Total
              </span>

              <span className="font-bold text-xl text-blue-600">
                ₹{totalAmount}
              </span>

            </div>

            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Checkout
            </button>

          </div>
        )}

      </div>

    </div>
  );
};

export default Cart;