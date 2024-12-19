"use client";

import Link from "next/link";
import { useCart } from "@/app/CartContext";

export default function Navbar() {
  const { cartItems } = useCart();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">E-Shop</div>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-8">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-500 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/cart"
            className="flex items-center text-gray-700 hover:text-blue-500 transition-colors"
          >
            Cart
            {cartItems.length > 0 && (
              <span className="ml-2 text-sm bg-red-500 text-white px-2 py-1 rounded-full">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button className="text-gray-600 hover:text-blue-500 focus:outline-none">
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="hidden md:hidden bg-white shadow-md p-4 space-y-4">
        <Link
          href="/"
          className="block text-gray-700 hover:text-blue-500 transition-colors"
        >
          Home
        </Link>
        <Link
          href="/cart"
          className="block text-gray-700 hover:text-blue-500 transition-colors"
        >
          Cart
          {cartItems.length > 0 && (
            <span className="ml-2 text-sm bg-red-500 text-white px-2 py-1 rounded-full">
              {cartItems.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
