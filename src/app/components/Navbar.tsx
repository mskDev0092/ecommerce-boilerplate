"use client";

import Link from "next/link";
import { useCart } from "./CartContext";
import { useState } from "react";

export default function Navbar() {
  const { cartItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const handleMenuClick = () => {
    setIsMobileMenuOpen(false); // Close the mobile menu when a link is clicked
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-3xl font-extrabold text-white">
          E-Shop
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className="text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            Home
          </Link>

          <Link
            href="/login"
            className="text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            Signup
          </Link>
          <Link
            href="/management"
            className="text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            Manage
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            <img
              src="/images/cart.png"
              alt="cart"
              className="h-6 w-6 mr-2" // Adjust the size of the cart icon
            />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
        {/* Mobile Menu Button (Hamburger) */}
        <div className="md:hidden flex items-center space-x-4">
          <Link
            href="/cart"
            className="relative flex items-center text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            <img
              src="/images/cart.png"
              alt="cart"
              className="h-6 w-6 mr-2" // Adjust the size of the cart icon
            />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <img
              src={
                isMobileMenuOpen ? "/images/close.png" : "/images/settings.png"
              } // replace with your image path for the menu icon
              alt={isMobileMenuOpen ? "Close" : "Menu"}
              className="h-6 w-6" // Adjust the size as needed
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 space-y-4">
          <Link
            href="/"
            className="block text-xl font-semibold hover:text-yellow-300 transition-colors"
            onClick={handleMenuClick}
          >
            Home
          </Link>
          <Link
            href="/cart"
            className="block relative text-xl font-semibold hover:text-yellow-300 transition-colors"
            onClick={handleMenuClick}
          >
            Cart
          </Link>
          <Link
            href="/login"
            className="block text-xl font-semibold hover:text-yellow-300 transition-colors"
            onClick={handleMenuClick}
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="block text-xl font-semibold hover:text-yellow-300 transition-colors"
            onClick={handleMenuClick}
          >
            Signup
          </Link>
        </div>
      )}
    </nav>
  );
}
