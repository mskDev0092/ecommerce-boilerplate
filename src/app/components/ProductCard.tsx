// /src/app/components/ProductCard.tsx

import Link from "next/link";
import { useCart } from "@/app/CartContext";

interface Product {
  _id: { $oid: string };
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
      <div className="flex-grow">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-4 flex flex-col">
        <h2 className="text-lg font-bold text-gray-800">{product.name}</h2>
        <p className="text-sm text-gray-600 mb-2">
          {product.description.length > 100
            ? `${product.description.slice(0, 100)}...`
            : product.description}
        </p>
        <p className="text-blue-600 font-semibold mb-2">
          ${product.price.toFixed(2)}
        </p>

        <div className="mt-auto flex justify-between">
          <Link
            href={`/product/${product._id.$oid}`}
            className="text-blue-500 hover:text-blue-600"
          >
            View Details
          </Link>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
