"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Trash2, MinusCircle, PlusCircle } from "lucide-react";

export default function CartPage() {
  const {
    cartItems,
    incrementItemQuantity,
    decrementItemQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const router = useRouter();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    router.push("/checkout");
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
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
                className="flex flex-col md:flex-row items-center justify-between bg-white p-4 md:p-6 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200"
              >
                <div className="flex items-center space-x-4 md:space-x-6 w-full md:w-auto">
                  <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-300">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={96}
                      height={96}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {item.name}
                    </h2>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {item.description}
                    </p>
                    <p className="text-lg font-medium text-gray-900 mt-2">
                      ${item.price.toFixed(2)}
                    </p>

                    <div className="flex items-center mt-3 space-x-4">
                      {/* Quantity Control */}
                      <button
                        onClick={() => decrementItemQuantity(item.id)}
                        className="relative p-2 rounded-full hover:bg-red-200 bg-red-500 text-white transition flex items-center justify-center"
                      >
                        <MinusCircle className="w-6 h-6" />
                      </button>
                      <span className="text-lg font-bold text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => incrementItemQuantity(item.id)}
                        className="relative p-2 rounded-full hover:bg-green-200 bg-green-500 text-white transition flex items-center justify-center"
                      >
                        <PlusCircle className="w-6 h-6" />
                      </button>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id, true)}
                        className="relative p-2 rounded-full hover:bg-red-300 bg-red-600 text-white transition flex items-center justify-center"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-gray-900">
                Total:{" "}
                <span className="text-green-600">${totalPrice.toFixed(2)}</span>
              </p>
              <p className="text-sm text-gray-500">
                Taxes and shipping calculated at checkout
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                className="flex items-center justify-center px-6 py-3 text-white bg-red-600 rounded-lg shadow-md transition-all hover:bg-red-700 hover:scale-105 active:scale-100"
                onClick={clearCart}
              >
                🗑 Clear Cart
              </button>

              <button
                className="flex items-center justify-center px-6 py-3 text-white bg-green-600 rounded-lg shadow-md transition-all hover:bg-green-700 hover:scale-105 active:scale-100"
                onClick={handleCheckout}
              >
                🛒 Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
