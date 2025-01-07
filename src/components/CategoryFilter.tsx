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
    <div className="bg-white rounded-lg shadow-lg overflow-hidden text-white bg-opacity-40 backdrop-blur-md py-4">
      <div className="container mx-auto px-4">
        {/* Mobile toggle button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="block md:hidden text-white text-sm bg-blue-600 px-3 py-2 rounded-sm w-full text-center hover:bg-blue-700 mb-4"
        >
          {isMenuOpen ? "Hide Categories" : "Show Categories"}
        </button>

        {/* Categories grid for mobile and desktop */}
        <div
          className={`${
            isMenuOpen ? "block" : "hidden"
          } grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 md:block`}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className="px-4 py-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors text-sm sm:text-base text-center"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
