"use client";

import { useState } from "react";
import Link from "next/link"; // Import the Link component from next/link
import products from "@/app/data/products.json"; // Assuming product data is here
import CategoryFilter from "@/app/components/CategoryFilter";
import { useCart } from "@/app/CartContext";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div>
      {/* Category Filter */}
      <CategoryFilter
        onSelectCategory={setSelectedCategory}
        products={products}
      />

      {/* Product Grid */}
      <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product._id.$oid}
            className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group hover:shadow-2xl transition-shadow"
          >
            {/* Link to individual product page */}
            <Link href={`/product/${product._id.$oid}`}>
              {/* Image */}
              <div className="flex-grow">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-48 w-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col">
                <h2 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h2>
                <p className="text-sm text-gray-600 mb-2">
                  {product.description.length > 100
                    ? `${product.description.slice(0, 100)}...`
                    : product.description}
                </p>
                <p className="text-blue-600 font-semibold mb-2">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </Link>

            {/* Add to Cart Button */}
            <button
              className="mt-auto px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
