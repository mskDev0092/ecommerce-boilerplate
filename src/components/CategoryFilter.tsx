"use client";

import { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

export default function CategoryFilter({ onSelectCategory, products }) {
  const [categories, setCategories] = useState<string[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Extract unique categories from the product list
    const uniqueCategories = [
      "All",
      ...new Set(products.map((product) => product.category)),
    ];
    setCategories(uniqueCategories);
  }, [products]);

  // Scroll categories on arrow button click
  const scrollCategories = (direction: "left" | "right") => {
    if (containerRef.current) {
      const scrollAmount = 200;
      containerRef.current.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative bg-white rounded-lg shadow-lg overflow-hidden text-white bg-opacity-40 backdrop-blur-md py-4">
      <div className="container mx-auto px-4">
        {/* Toggle Button to Show Categories */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white bg-blue-600 px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-blue-700 transition"
        >
          <span>{isMenuOpen ? "Hide Categories" : "Show Categories"}</span>
          <ChevronDown
            className={`w-5 h-5 transition-transform ${
              isMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Categories List - Click to Show */}
        {isMenuOpen && (
          <div className="relative flex items-center mt-4">
            {/* Left Scroll Button */}
            <button
              onClick={() => scrollCategories("left")}
              className="p-2 bg-gray-200 text-gray-800 rounded-full shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Categories Scrollable List */}
            <div
              ref={containerRef}
              className="flex flex-nowrap overflow-x-auto space-x-2 w-full px-4 scrollbar-hide"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => onSelectCategory(category)}
                  className="px-4 py-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors text-sm sm:text-base whitespace-nowrap"
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Right Scroll Button */}
            <button
              onClick={() => scrollCategories("right")}
              className="p-2 bg-gray-200 text-gray-800 rounded-full shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Hide scrollbar completely */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE/Edge */
          scrollbar-width: none; /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none; /* Chrome/Safari */
        }
      `}</style>
    </div>
  );
}
