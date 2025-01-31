"use client";

import { useState } from "react";
import { useQuery } from "@apollo/client";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import HeroSection from "@/components/HeroSection";
import { GetCatalog } from "../app/graphql/queries/catalog.query";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { loading, error, data } = useQuery(GetCatalog);

  if (loading) return <p>Loading...</p>;
  if (error) {
    console.error("GraphQL Error:", error); // Log the error for debugging
    return <p>Error: {error.message}</p>;
  }

  const products = data.getCatalog; // Access the products from the response

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="container mx-auto p-2">
      <HeroSection />
      <CategoryFilter
        onSelectCategory={setSelectedCategory}
        products={products}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
