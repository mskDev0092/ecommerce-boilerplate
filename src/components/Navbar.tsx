"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
  const { cartItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Calculate cart item count
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  // Fetch the user profile
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await fetch("/api/auth/me");
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        }
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
      }
    };

    fetchUserProfile();
  }, []);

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
            <Image src="/images/cart.png" alt="Cart" width={24} height={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link
                href="/profile"
                className="flex items-center space-x-2 hover:text-yellow-300 transition-colors"
              >
                <div className="flex items-center justify-center bg-yellow-500 text-black rounded-full h-8 w-8 text-sm font-bold">
                  {user.name.charAt(0)}
                </div>
                <span>{user.name}</span>
              </Link>
              <Link
                href="/api/auth/logout"
                className="text-lg font-medium hover:text-yellow-300 transition-colors"
              >
                Logout
              </Link>
            </>
          ) : (
            <Link
              href="/api/auth/login"
              className="text-lg font-medium hover:text-yellow-300 transition-colors"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <Link
            href="/cart"
            className="relative flex items-center text-lg font-medium hover:text-yellow-300 transition-colors"
          >
            <Image src="/images/cart.png" alt="Cart" width={24} height={24} />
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
            <Image
              src={
                isMobileMenuOpen ? "/images/close.png" : "/images/settings.png"
              }
              alt={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
              width={24}
              height={24}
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
          {user ? (
            <>
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center bg-yellow-500 text-black rounded-full h-8 w-8 text-sm font-bold">
                  {user.name.charAt(0)}
                </div>
                <span>{user.name}</span>
              </div>
              <Link
                href="/api/auth/logout"
                className="block text-xl font-semibold hover:text-yellow-300 transition-colors"
                onClick={handleMenuClick}
              >
                Logout
              </Link>
            </>
          ) : (
            <Link
              href="/api/auth/login"
              className="block text-xl font-semibold hover:text-yellow-300 transition-colors"
              onClick={handleMenuClick}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
