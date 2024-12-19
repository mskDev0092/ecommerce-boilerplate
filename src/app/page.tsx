"use client";

import { useCart } from "@/app/CartContext";

export default function HomePage() {
  const { addToCart } = useCart();

  const products = [
    { id: 1, name: "Wireless Headphones", price: "$99.99" },
    { id: 2, name: "Smartphone", price: "$799.99" },
    { id: 3, name: "Laptop", price: "$1299.99" },
    { id: 4, name: "Smart Watch", price: "$199.99" },
    { id: 5, name: "Gaming Console", price: "$499.99" },
    { id: 6, name: "Bluetooth Speaker", price: "$59.99" },
    { id: 7, name: "4K TV", price: "$999.99" },
    { id: 8, name: "Camera", price: "$749.99" },
    { id: 9, name: "Drone", price: "$599.99" },
    { id: 10, name: "Wireless Keyboard", price: "$49.99" },
  ];

  return (
    <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
          <p className="text-gray-700 font-medium">{product.price}</p>
          <button
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
