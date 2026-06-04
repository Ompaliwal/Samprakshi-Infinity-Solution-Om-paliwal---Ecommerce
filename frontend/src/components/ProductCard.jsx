import { useCart } from "../context/CartContext";

const ProductCard = ({
  product,
}) => {
  const { addToCart } =
    useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-5">

        <h3 className="text-xl font-semibold mb-2">

          {product.name}

        </h3>

        <p className="text-gray-500 text-sm mb-3">

          {product.description}

        </p>

        <div className="flex justify-between items-center">

          <span className="text-2xl font-bold text-blue-600">
            ₹{product.price}
          </span>

          <button
            onClick={() =>
              addToCart(product)
            }
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;