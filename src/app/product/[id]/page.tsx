"use client";

import { useState, useEffect } from "react";
import products from "@/app/data/products.json"; // Assuming product data is here
import { useCart } from "@/app/CartContext"; // Assuming the useCart hook is used for cart management

const ProductDetailPage = ({ params }) => {
  const { id } = params; // Access the dynamic `id` from params
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart(); // Hook to add items to the cart

  // Find the product based on the dynamic ID from the URL
  useEffect(() => {
    const selectedProduct = products.find((product) => product._id.$oid === id);
    setProduct(selectedProduct);
  }, [id]); // Runs when the `id` changes

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col lg:flex-row">
        {/* Image with consistent size and aspect ratio */}
        <div className="lg:w-1/2 mb-6 lg:mb-0">
          <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden relative">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:w-1/2 pl-0 lg:pl-8">
          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-lg text-gray-600 mt-2">{product.description}</p>
          <p className="text-xl text-blue-600 font-semibold mt-4">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Seller: <strong>{product.seller.name}</strong>
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Rating: {product.seller.rating} ⭐
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Contact: {product.seller.contact}
          </p>

          {/* Add to Cart Button */}
          <button
            className="mt-6 px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            onClick={() => addToCart(product)} // Adds the product to the cart
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
