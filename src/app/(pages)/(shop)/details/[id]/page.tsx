"use client";

import { FC } from "react";
import { notFound } from "next/navigation"; // For handling 404
import { useCart } from "../../../../../context/CartContext";
import { useQuery } from "@apollo/client";
import { GetCatalogById } from "../../../../graphql/queries/catalog.query"; // Adjust the import path accordingly
import { useParams } from "next/navigation"; // Import for dynamic routing
import Image from "next/image";
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  seller?: {
    name?: string;
    rating?: number;
    contact?: string;
  };
}

const ProductDetailPage: FC = () => {
  const { id } = useParams(); // Use next/navigation's useParams() for dynamic routing

  const { addToCart } = useCart();

  // Use Apollo Client to fetch the product by ID
  const { loading, error, data } = useQuery(GetCatalogById, {
    variables: { id },
    skip: !id, // Skip the query if id is not available
  });

  // Handle loading state
  if (loading) {
    return <div>Loading...</div>; // Show loading message while fetching
  }

  // Handle error state
  if (error) {
    console.error("Error fetching product:", error);
    notFound(); // Trigger 404 if there's an error
    return null; // Return null as notFound will handle the navigation
  }

  // Check if product data is available
  const product: Product | undefined = data?.getCatalogById;

  if (!product) {
    return <div>Product not found</div>; // In case product is not available
  }

  return (
    <div className="container mx-auto p-4 ">
      <div className="flex flex-col lg:flex-row">
        {/* Product Image */}
        <div className="lg:w-1/2 mb-6 lg:mb-0 ">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={500}
            height={800}
            className="w-full h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Product Details */}
        <div className="lg:w-1/2 pl-0 lg:pl-8">
          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-lg text-gray-600 mt-2">{product.description}</p>
          <p className="text-xl text-blue-600 font-semibold mt-4">
            ${product.price.toFixed(2)}
          </p>

          {/* Seller Info */}
          <p className="text-sm text-gray-500 mt-4">
            Seller: <strong>{product.seller?.name || "Unknown"}</strong>
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Rating: {product.seller?.rating || "No ratings"} ⭐
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Contact: {product.seller?.contact || "N/A"}
          </p>

          <button
            className="mt-6 px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
