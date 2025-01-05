"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { useState } from "react";
import { useSession, signOut, signIn } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const { cartItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Calculate cart item count
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  // Toggle mobile menu state
  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu when a link is clicked
  const handleMenuClick = () => {
    setIsMobileMenuOpen(false);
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
            href="/cart"
            className="relative flex items-center text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            <img src="/images/cart.png" alt="Cart" className="h-6 w-6 mr-2" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          {session ? (
            <button
              onClick={() => signOut({ callbackUrl: "/sign-in" })}
              className="text-lg font-medium hover:text-yellow-300 transition-colors"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/sign-in"
              className="text-lg font-medium hover:text-yellow-300 transition-colors"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="md:hidden flex items-center space-x-4">
          <Link
            href="/cart"
            className="relative flex items-center text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            <img src="/images/cart.png" alt="Cart" className="h-6 w-6 mr-2" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={toggleMenu}
            className="text-white focus:outline-none"
          >
            <img
              src={isMobileMenuOpen ? "/images/close.png" : "/images/menu.png"}
              alt={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
              className="h-6 w-6"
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
          {session ? (
            <button
              onClick={() => {
                signOut({ callbackUrl: "/sign-in" });
                handleMenuClick();
              }}
              className="block text-xl font-semibold hover:text-yellow-300 transition-colors"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="block text-xl font-semibold hover:text-yellow-300 transition-colors"
                onClick={handleMenuClick}
              >
                Login
              </Link>
              <Link
                href="/sign-up"
                className="block text-xl font-semibold hover:text-yellow-300 transition-colors"
                onClick={handleMenuClick}
              >
                Signup
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
