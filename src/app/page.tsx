"use client";
// The "use client" directive is required in Next.js 13+ for components or pages that use client-side React features like useState or useEffect.

import { useState, useEffect } from "react";
// Import React hooks: useState for state management and useEffect for side effects like fetching data.

import CategoryFilter from "@/components/CategoryFilter";
// Import the CategoryFilter component, which is responsible for filtering products by category.

import ProductCard from "@/components/ProductCard";
// Import the ProductCard component, which is used to display individual product details.

export default function HomePage() {
  // State to manage the selected category for filtering products.
  const [selectedCategory, setSelectedCategory] = useState("All");

  // State to store the list of products fetched from the server.
  const [products, setProducts] = useState([]);

  // useEffect runs once when the component mounts to fetch product data.
  useEffect(() => {
    // Function to fetch products from the backend API.
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products"); // Fetch data from the "/api/products" endpoint.
        if (res.ok) {
          const data = await res.json(); // Parse the JSON response.
          setProducts(data); // Update the state with fetched products.
        } else {
          console.error("Failed to fetch products."); // Log an error if the fetch fails.
        }
      } catch (error) {
        console.error("An error occurred while fetching products:", error);
      }
    }

    fetchProducts(); // Trigger the product fetch.
  }, []); // Empty dependency array ensures this runs only once when the component mounts.

  // Filter products based on the selected category.
  const filteredProducts =
    selectedCategory === "All"
      ? products // If "All" is selected, show all products.
      : products.filter((product) => product.category === selectedCategory);
  // Otherwise, show only products that match the selected category.

  return (
    <div className="container mx-auto p-6">
      {/* Render the CategoryFilter component.
          Pass the setSelectedCategory function to update the selected category.
          Pass the products data for use in the filter (e.g., to dynamically generate category options). */}
      <CategoryFilter
        onSelectCategory={setSelectedCategory}
        products={products}
      />

      {/* Render the grid of ProductCard components. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
        {/* Map over the filtered products and render a ProductCard for each. 
            Use the product's unique _id as the key. */}
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
