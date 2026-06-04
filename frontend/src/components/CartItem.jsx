import {
    FaPlus,
    FaMinus,
    FaTrash,
  } from "react-icons/fa";
  
  import {
    useCart,
  } from "../context/CartContext";
  
  const CartItem = ({
    item,
  }) => {
    const {
      increaseQuantity,
      decreaseQuantity,
      removeItem,
    } = useCart();
  
    return (
      <div className="flex gap-4 mb-5 border rounded-xl p-3">
  
        {/* Image */}
  
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-24 h-24 object-cover rounded-lg"
        />
  
        {/* Content */}
  
        <div className="flex-1">
  
          <h3 className="font-semibold">
            {item.name}
          </h3>
  
          <p className="text-blue-600 font-bold mt-1">
            ₹{item.price}
          </p>
  
          {/* Quantity */}
  
          <div className="flex items-center gap-3 mt-3">
  
            <button
              onClick={() =>
                decreaseQuantity(
                  item._id
                )
              }
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <FaMinus size={12} />
            </button>
  
            <span className="font-semibold">
              {item.quantity}
            </span>
  
            <button
              onClick={() =>
                increaseQuantity(
                  item._id
                )
              }
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <FaPlus size={12} />
            </button>
  
          </div>
  
        </div>
  
        {/* Delete */}
  
        <button
          onClick={() =>
            removeItem(item._id)
          }
          className="text-red-500"
        >
          <FaTrash />
        </button>
  
      </div>
    );
  };
  
  export default CartItem;