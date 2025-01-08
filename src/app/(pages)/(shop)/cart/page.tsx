"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation"; // To handle navigation
export default function CartPage() {
  const { cartItems, decrementItemQuantity, clearCart } = useCart();
  const router = useRouter();
  // Calculate total price for cart items
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  // Navigate to Checkout page
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty! Add items to proceed.");
      return;
    }
    router.push("/checkout");
  };
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-lg text-center text-gray-600">
          Your cart is empty. Start shopping now!
        </p>
      ) : (
        <>
          <ul className="space-y-6">
            {cartItems.map((item) => (
              <li
                key={item._id} // Assuming '_id' is the MongoDB ObjectID or product ID
                className="flex items-center justify-between bg-white p-4 rounded-lg shadow-lg"
              >
                {/* Product Image */}
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-20 w-20 object-cover rounded-lg"
                />

                {/* Product Details */}
                <div className="flex-1 ml-4">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {item.name}
                  </h2>
                  <p className="text-sm text-gray-500">{item.description}</p>
                  <p className="text-lg text-gray-900 font-medium mt-1">
                    ${item.price.toFixed(2)}
                  </p>
                  <div className="flex items-center justify-between mt-2 text-gray-700">
                    <span className="text-sm">Quantity: {item.quantity}</span>
                    <button
                      className="text-red-500 hover:text-red-700"
                      onClick={() => decrementItemQuantity(item._id)} // Adjusted to work with MongoDB's _id
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Total and Clear Cart */}
          <div className="mt-8 flex justify-between items-center border-t pt-6">
            <p className="text-2xl font-semibold text-gray-800">
              Total:{" "}
              <span className="text-xl font-bold text-blue-600">
                ${totalPrice.toFixed(2)}
              </span>
            </p>
            <div className="flex space-x-4">
              <button
                className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-300 transform hover:scale-105"
                onClick={handleCheckout}
              >
                Checkout
              </button>
              <button
                className="px-6 py-3 bg-gray-200 text-gray-900 rounded-lg shadow-md hover:bg-gray-300 transition duration-300 transform hover:scale-105"
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
