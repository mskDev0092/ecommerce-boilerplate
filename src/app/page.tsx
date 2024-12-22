"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import CategoryFilter from "@/app/components/CategoryFilter";
import { useCart } from "@/app/components/CartContext";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      } else {
        console.error("Failed to fetch products.");
      }
    }

    fetchProducts();
  }, []);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="container mx-auto p-6">
      {/* Category Filter */}
      <CategoryFilter
        onSelectCategory={setSelectedCategory}
        products={products}
      />

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col group hover:shadow-lg transition-shadow"
          >
            {/* Link to individual product page */}
            <Link href={`/product/${product._id}`}>
              {/* Image */}
              <div className="relative h-56">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover rounded-t-lg group-hover:scale-105 transition-transform"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col">
                <h2 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h2>
                <p className="text-sm text-gray-600 mt-2 mb-4">
                  {product.description.length > 100
                    ? `${product.description.slice(0, 100)}...`
                    : product.description}
                </p>
                <p className="text-lg text-blue-600 font-semibold">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </Link>

            {/* Add to Cart Button */}
            <button
              className="mt-auto px-4 py-2 bg-blue-500 text-white rounded-b-lg hover:bg-blue-600 transition-colors"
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
