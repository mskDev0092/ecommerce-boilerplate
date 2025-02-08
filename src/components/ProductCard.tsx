"use client";

import { FC } from "react";
import Link from "next/link";
import { Product } from "@/types";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const { addToCart, getItemQuantity } = useCart();
  const itemQuantity = getItemQuantity?.(product.id) || 0; // Ensure no errors if undefined

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-lg overflow-hidden group transition-all p-5 flex flex-col border border-gray-200 
                  hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-gray-200"
    >
      {/* Image Wrapper */}
      <Link href={`/details/${product.id}`} className="relative block">
        <div className="w-full h-52 flex items-center justify-center overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={200}
            height={200}
            className="object-contain max-h-full group-hover:scale-105 transition-transform"
          />
        </div>
      </Link>

      {/* Product Details */}
      <div className="mt-4 flex flex-col gap-2">
        <h2
          className="text-sm font-semibold text-gray-800 truncate"
          title={product.name}
        >
          {product.name}
        </h2>

        {/* Price & Cart Icon - Aligned */}
        <div className="flex justify-between items-center mt-1">
          <p className="text-lg font-bold text-red-600">
            Rs. {product.price.toLocaleString()}
            {product.originalPrice && (
              <span className="text-gray-400 line-through text-sm ml-2">
                {product.originalPrice.toLocaleString()}
              </span>
            )}
          </p>
          <button
            onClick={handleAddToCart}
            className="relative p-2 rounded-full hover:bg-gray-100 transition flex items-center justify-center"
          >
            <ShoppingCart className="w-5 h-5 text-gray-500 hover:text-gray-800" />

            {/* Cart Count Badge (Per Product) */}
            {itemQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md">
                {itemQuantity}
              </span>
            )}
          </button>
        </div>

        {/* Seller & Rating - Aligned */}
        <div className="flex justify-between items-center text-xs text-gray-600">
          <span className="font-medium">
            {product.seller?.name || "Unknown"}
          </span>
          <span className="flex items-center space-x-1">
            ⭐{" "}
            {product.seller?.rating ? product.seller.rating.toFixed(1) : "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
