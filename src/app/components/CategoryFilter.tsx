"use client";

import { useEffect, useState } from "react";

export default function CategoryFilter({ onSelectCategory, products }) {
  const [categories, setCategories] = useState<string[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Extract unique categories from the product list
    const uniqueCategories = [
      "All",
      ...new Set(products.map((product) => product.category)),
    ];
    setCategories(uniqueCategories);
  }, [products]);

  return (
    <div className="bg-gray-800 text-white py-4">
      <div className="container mx-auto px-4">
        {/* Mobile toggle button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="block md:hidden text-white text-lg bg-blue-600 px-4 py-2 rounded-sm w-full text-center hover:bg-blue-700 mb-4"
        >
          {isMenuOpen ? "Hide Categories" : "Show Categories"}
        </button>

        {/* Categories grid for mobile and desktop */}
        <div
          className={`${
            isMenuOpen ? "block" : "hidden"
          } grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 md:block`}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className="px-3 py-1 bg-blue-600 rounded-sm hover:bg-blue-700 transition-colors text-sm sm:text-base lg:text-lg text-center"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
