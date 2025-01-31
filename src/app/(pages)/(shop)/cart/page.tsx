"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { cartItems, decrementItemQuantity, clearCart } = useCart();
  const router = useRouter();

  // Calculate total price for cart items
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Handle checkout button click
  const handleCheckout = () => {
    router.push("/checkout");
  };

  return (
    <div className="container mx-auto p-8 max-w-5xl">
      <h1 className="text-3xl font-semibold text-center text-gray-900 mb-8">
        Your Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-lg text-center text-gray-500">
          Your cart is empty. Browse our products and start shopping!
        </p>
      ) : (
        <>
          <ul className="space-y-6">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between bg-white p-6 rounded-lg shadow-lg transition-all hover:shadow-xl"
              >
                <div className="flex items-center space-x-6">
                  {/* Product Image */}
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="object-cover rounded-lg"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-gray-800">
                      {item.name}
                    </h2>
                    <p className="text-sm text-gray-600">{item.description}</p>
                    <p className="text-lg font-medium text-gray-900 mt-2">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-sm text-gray-600">
                        Quantity: {item.quantity}
                      </span>
                      <button
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                        onClick={() => decrementItemQuantity(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Total, Clear Cart, and Checkout Buttons */}
          <div className="mt-12 flex justify-between items-center border-t pt-6">
            <p className="text-2xl font-semibold text-gray-900">
              Total:{" "}
              <span className="text-green-600">${totalPrice.toFixed(2)}</span>
            </p>
            <div className="space-x-4">
              <button
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
                onClick={clearCart}
              >
                Clear Cart
              </button>
              <button
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
