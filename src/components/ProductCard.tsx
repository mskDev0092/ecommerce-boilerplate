"use client";

import { FC } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { Product } from "@/types"; // Assuming you have a Product type defined elsewhere
import Image from "next/image";
interface ProductCardProps {
  product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart(); // Using the cart context

  const handleAddToCart = () => {
    addToCart(product); // Add product to cart
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col group hover:shadow-lg transition-shadow">
      {/* Link to individual product page */}
      <Link href={`/product/${product._id}`}>
        {/* Image */}
        <div className="relative h-56">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={50}
            height={50}
            className="absolute inset-0 w-full h-full object-cover rounded-t-lg group-hover:scale-105 transition-transform"
          />
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col">
          <h2 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h2>
          <p className="text-sm text-gray-600 mt-2 mb-4">
            {product.description.length > 100
              ? `${product.description.slice(0, 100)}...`
              : product.description}
          </p>
          <p className="text-lg text-blue-600 font-semibold">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <button
        className="mt-auto px-4 py-2 bg-blue-500 text-white rounded-b-lg hover:bg-blue-600 transition-colors"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
