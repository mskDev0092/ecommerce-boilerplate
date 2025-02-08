"use client";

import { FC } from "react";
import { notFound } from "next/navigation";
import { useCart } from "../../../../../context/CartContext";
import { useQuery } from "@apollo/client";
import { GetCatalogById } from "../../../../graphql/queries/catalog.query";
import { useParams } from "next/navigation";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  seller?: {
    name?: string;
    rating?: number;
    contact?: string;
  };
}

const ProductDetailPage: FC = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const { loading, error, data } = useQuery(GetCatalogById, {
    variables: { id },
    skip: !id,
  });

  if (loading) return <div>Loading...</div>;
  if (error) {
    console.error("Error fetching product:", error);
    notFound();
    return null;
  }

  const product: Product | undefined = data?.getCatalogById;
  if (!product) return <div>Product not found</div>;

  // Calculate discount percentage
  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : null;

  return (
    <div className="container mx-auto p-4 lg:p-8 flex flex-col lg:flex-row gap-10">
      {/* Left Section: Product Images */}
      <div className="lg:w-1/2 flex flex-col">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={500}
          height={500}
          className="w-full h-[450px] object-contain rounded-lg shadow-md"
        />

        {/* Thumbnail Images */}
        <div className="flex gap-2 mt-3">
          {[product.imageUrl, product.imageUrl, product.imageUrl].map(
            (img, index) => (
              <Image
                key={index}
                src={img}
                alt={`Thumbnail ${index + 1}`}
                width={60}
                height={60}
                className="w-16 h-16 object-cover border rounded-md cursor-pointer hover:ring-2 hover:ring-gray-400"
              />
            )
          )}
        </div>
      </div>

      {/* Right Section: Product Details */}
      <div className="lg:w-1/2">
        {/* Product Name & Seller Info */}
        <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
        <p className="text-gray-600 text-sm mt-1">
          Seller:{" "}
          <span className="font-semibold">
            {product.seller?.name || "Unknown"}
          </span>
          | ⭐ {product.seller?.rating?.toFixed(1) || "N/A"}
        </p>
        <p className="text-gray-500 text-sm">
          📞 Contact: {product.seller?.contact || "N/A"}
        </p>

        {/* Product Description */}
        <p className="text-gray-700 text-sm mt-2">{product.description}</p>

        {/* Lightning Deal Section */}
        <div className="mt-3 bg-orange-100 border-l-4 border-orange-500 p-3 text-orange-700 rounded-lg">
          <p className="font-semibold">
            ⚡ Lightning Deal |{" "}
            <span className="font-normal">Ends in: 03:08:20</span>
          </p>
        </div>

        {/* Pricing Section */}
        <div className="mt-4 flex items-center space-x-2">
          <span className="text-3xl font-bold text-red-600">
            Rs. {product.price.toLocaleString()}
          </span>
          {discount && (
            <>
              <span className="text-gray-500 line-through text-lg">
                Rs. {product.originalPrice?.toLocaleString()}
              </span>
              <span className="text-sm text-orange-600 font-semibold">
                -{discount}% limited time
              </span>
            </>
          )}
        </div>

        {/* Free Shipping & Returns */}
        <div className="mt-3 text-sm text-green-600">
          ✅ Free shipping on all orders
          <br />✅ Free returns & price adjustment
        </div>

        {/* Add to Cart Button */}
        <button
          className="mt-6 w-full bg-orange-500 text-white py-3 text-lg font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-orange-600 transition"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart className="w-6 h-6" /> Add to Cart
        </button>
      </div>
    </div>
  );
  sa;
};

export default ProductDetailPage;
