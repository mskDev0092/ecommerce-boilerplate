"use client";

import { useCart } from "@/app/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  const totalPrice = cartItems.reduce((total, item) => {
    const price = parseFloat(item.price.replace("$", ""));
    return total + price;
  }, 0);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <ul className="space-y-4">
          {cartItems.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-white p-4 shadow rounded"
            >
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p>{item.price}</p>
              </div>
              <button
                className="px-4 py-2 bg-red-500 text-white rounded"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      {cartItems.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold">
            Total: ${totalPrice.toFixed(2)}
          </h2>
          <button className="mt-4 px-6 py-3 bg-green-500 text-white rounded">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
