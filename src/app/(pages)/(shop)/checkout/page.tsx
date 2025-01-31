"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
  });

  const [error, setError] = useState<string | null>(null);

  // Calculate total price for cart items
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation check
    if (
      !formData.name ||
      !formData.address ||
      !formData.phone ||
      !formData.email
    ) {
      setError("All fields are required.");
      return;
    }

    setError(null); // Reset error message
    // Simulate order submission
    alert("Order submitted successfully. Payment will be on delivery.");

    // Clear cart after submission
    clearCart();

    // Redirect to order confirmation page or success page
    router.push("/order-confirmation");
  };

  return (
    <div className="container mx-auto p-8 max-w-5xl">
      <h1 className="text-3xl font-semibold text-center text-gray-900 mb-8">
        Checkout
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-lg text-center text-gray-500">
          Your cart is empty. Please add items to your cart before proceeding.
        </p>
      ) : (
        <>
          <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Order Summary
            </h2>
            <ul className="space-y-4">
              {cartItems.map((item) => (
                <li key={item.id} className="flex justify-between items-center">
                  <span className="text-lg font-medium text-gray-800">
                    {item.name}
                  </span>
                  <span className="text-lg text-gray-600">
                    {item.quantity} x ${item.price.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-between items-center border-t pt-4">
              <p className="text-2xl font-semibold text-gray-900">
                Total:{" "}
                <span className="text-green-600">${totalPrice.toFixed(2)}</span>
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Billing Information
            </h3>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div className="mt-8 flex justify-between items-center">
              <p className="text-lg font-semibold text-gray-800">
                Payment: Payment on Delivery
              </p>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
              >
                Submit Order
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
