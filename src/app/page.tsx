"use client";

import { useState, useEffect } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";

const banners = [
  { id: 1, title: "Summer Sale", subtitle: "Up to 50% Off", bg: "from-orange-400 to-red-500", link: "/" },
  { id: 2, title: "New Arrivals", subtitle: "Fresh Picks", bg: "from-blue-400 to-indigo-500", link: "/" },
  { id: 3, title: "Free Shipping", subtitle: "On Orders $50+", bg: "from-green-400 to-teal-500", link: "/" },
];

const quickCategories = [
  { name: "Electronics", icon: "📱", count: 120 },
  { name: "Fashion", icon: "👗", count: 85 },
  { name: "Home", icon: "🏠", count: 64 },
  { name: "Sports", icon: "⚽", count: 42 },
  { name: "Beauty", icon: "💄", count: 78 },
  { name: "Toys", icon: "🧸", count: 35 },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Banner */}
      <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden mb-8 shadow-lg">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 bg-gradient-to-r ${banner.bg} transition-opacity duration-500 ${
              index === currentBanner ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="h-full flex items-center justify-between px-8 md:px-12">
              <div className="text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-2">{banner.title}</h2>
                <p className="text-lg md:text-xl opacity-90">{banner.subtitle}</p>
                <button className="mt-4 px-6 py-2 bg-white text-gray-900 rounded-full font-medium hover:bg-opacity-90 transition-all">
                  Shop Now
                </button>
              </div>
              <div className="hidden md:block text-8xl opacity-30">🛍️</div>
            </div>
          </div>
        ))}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentBanner ? "bg-white w-6" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Quick Categories */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-8">
        {quickCategories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setSelectedCategory(cat.name)}
            className={`p-4 rounded-xl text-center transition-all hover:scale-105 ${
              selectedCategory === cat.name
                ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg"
                : "bg-white shadow-sm hover:shadow-md"
            }`}
          >
            <div className="text-2xl mb-1">{cat.icon}</div>
            <div className={`text-xs font-medium ${selectedCategory === cat.name ? "text-white" : "text-gray-700"}`}>
              {cat.name}
            </div>
            <div className={`text-xs ${selectedCategory === cat.name ? "text-white/80" : "text-gray-500"}`}>
              {cat.count} items
            </div>
          </button>
        ))}
      </div>

      {/* Category Filter */}
      <CategoryFilter
        onSelectCategory={setSelectedCategory}
        products={products}
        selectedCategory={selectedCategory}
      />

      {/* Products Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-4xl">🔍</span>
          </div>
          <p className="text-gray-500 text-lg">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      {/* Bottom Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white rounded-xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">🚚</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Free Shipping</h3>
            <p className="text-sm text-gray-500">On orders over $50</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">🛡️</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Secure Payment</h3>
            <p className="text-sm text-gray-500">100% secure checkout</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">💬</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">24/7 Support</h3>
            <p className="text-sm text-gray-500">Dedicated support team</p>
          </div>
        </div>
      </div>
    </div>
  );
}