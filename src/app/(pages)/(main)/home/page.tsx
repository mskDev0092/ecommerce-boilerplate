"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@apollo/client";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import BannerAd from "@/components/BannerAd";
import { GetCatalog } from "@/app/graphql/queries/catalog.query";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { loading, error, data, fetchMore } = useQuery(GetCatalog, {
    variables: { first: 10, after: null }, // Load first 10 products
    notifyOnNetworkStatusChange: true,
  });

  const [isFetching, setIsFetching] = useState(false);

  // Infinite scroll handler
  const handleScroll = () => {
    if (
      window.innerHeight + document.documentElement.scrollTop !==
        document.documentElement.offsetHeight ||
      isFetching
    ) {
      return;
    }

    if (data?.getCatalog.pageInfo.hasNextPage) {
      setIsFetching(true);
      fetchMore({
        variables: { first: 10, after: data.getCatalog.pageInfo.endCursor },
        updateQuery: (prevResult, { fetchMoreResult }) => {
          setIsFetching(false);
          if (!fetchMoreResult) return prevResult;

          return {
            getCatalog: {
              edges: [
                ...prevResult.getCatalog.edges,
                ...fetchMoreResult.getCatalog.edges,
              ],
              pageInfo: fetchMoreResult.getCatalog.pageInfo,
            },
          };
        },
      });
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [data, isFetching]);

  if (loading && !data) return <p className="text-center">Loading...</p>;
  if (error) {
    console.error("GraphQL Error:", error);
    return <p className="text-center text-red-500">Error: {error.message}</p>;
  }

  const products = data.getCatalog.edges.map(({ node }) => node);
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-6">
      <BannerAd />
      <CategoryFilter
        onSelectCategory={setSelectedCategory}
        products={products}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {isFetching && (
        <p className="text-center text-gray-500 mt-4">
          Loading more products...
        </p>
      )}
    </div>
  );
}
