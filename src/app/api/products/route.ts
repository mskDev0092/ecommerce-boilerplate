import { NextResponse } from "next/server";
import type { Product } from "@/types";

const mockProducts: Product[] = [
  {
    _id: "1",
    name: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with noise cancellation and 20-hour battery life.",
    price: 99.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    stock: 50,
    rating: 4.5,
  },
  {
    _id: "2",
    name: "Running Shoes Pro",
    description: "Lightweight running shoes with superior cushioning and breathable mesh upper.",
    price: 129.99,
    category: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    stock: 30,
    rating: 4.7,
  },
  {
    _id: "3",
    name: "Smart Watch Series 5",
    description: "Feature-rich smartwatch with heart rate monitor, GPS, and water resistance.",
    price: 299.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    stock: 25,
    rating: 4.8,
  },
  {
    _id: "4",
    name: "Leather Messenger Bag",
    description: "Genuine leather messenger bag with multiple compartments and adjustable strap.",
    price: 89.99,
    category: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
    stock: 40,
    rating: 4.3,
  },
  {
    _id: "5",
    name: "Minimalist Desk Lamp",
    description: "Modern LED desk lamp with adjustable brightness and color temperature.",
    price: 49.99,
    category: "Home",
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
    stock: 60,
    rating: 4.6,
  },
  {
    _id: "6",
    name: "Stainless Steel Water Bottle",
    description: "Insulated stainless steel bottle that keeps drinks cold for 24 hours.",
    price: 24.99,
    category: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
    stock: 100,
    rating: 4.4,
  },
  {
    _id: "7",
    name: "Wireless Gaming Mouse",
    description: "High-performance wireless gaming mouse with programmable buttons and RGB lighting.",
    price: 79.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    stock: 35,
    rating: 4.7,
  },
  {
    _id: "8",
    name: "Cotton Graphic T-Shirt",
    description: "Premium cotton t-shirt with unique graphic print. Comfortable and stylish.",
    price: 29.99,
    category: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    stock: 80,
    rating: 4.2,
  },
  {
    _id: "9",
    name: "Portable Bluetooth Speaker",
    description: "Compact waterproof speaker with powerful bass and 12-hour playtime.",
    price: 59.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    stock: 45,
    rating: 4.5,
  },
  {
    _id: "10",
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat with alignment lines and carrying strap.",
    price: 34.99,
    category: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400",
    stock: 55,
    rating: 4.6,
  },
  {
    _id: "11",
    name: "Ceramic Coffee Mug Set",
    description: "Set of 4 ceramic mugs with unique glaze finish. Perfect for coffee lovers.",
    price: 39.99,
    category: "Home",
    imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400",
    stock: 70,
    rating: 4.4,
  },
  {
    _id: "12",
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with customizable switches and programmable macros.",
    price: 149.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400",
    stock: 20,
    rating: 4.9,
  },
];

export async function GET() {
  return NextResponse.json(mockProducts);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newProduct: Product = {
      _id: String(mockProducts.length + 1),
      ...body,
    };
    mockProducts.push(newProduct);
    return NextResponse.json(newProduct, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create product" }, { status: 400 });
  }
}