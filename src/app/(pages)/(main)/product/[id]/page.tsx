"use client";

import React, { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { useCart } from "../../../../../context/CartContext";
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

const ProductDetailPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const { addToCart } = useCart();

  // Unwrap the `params` object using React.use()
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const fetchParams = async () => {
      const resolvedParams = await params; // Unwrap the params Promise
      setId(resolvedParams.id); // Set the id state
    };

    fetchParams();
  }, [params]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setError("Invalid product ID");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/products/${id}`);

        if (!res.ok) {
          const errorData = await res.json();
          setError(errorData.message || "Error fetching product");
          notFound(); // Trigger 404 if product is not found
          return;
        }

        const productData: Product = await res.json();
        setProduct(productData);
      } catch (err) {
        setError("Error fetching product data");
        notFound(); // Trigger 404 on fetch error
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return <div>Loading...</div>; // Show loading message while fetching
  }

  if (error) {
    return <div>{error}</div>; // Display error if something went wrong
  }

  if (!product) {
    return <div>Product not found</div>; // In case product is not available
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col lg:flex-row">
        {/* Product Image */}
        <div className="lg:w-1/2 mb-6 lg:mb-0 ">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={2500}
            height={2500}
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
