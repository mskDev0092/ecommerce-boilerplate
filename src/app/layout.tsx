import type { Metadata } from "next";
import Link from "next/link";
import { CartProvider } from "@/context/CartContext";
import { UserProvider } from "@/context/UserContext";
import Navbar from "@/components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "E-Shop | Your Favorite Store",
  description: "Shop the best products at amazing prices",
  keywords: ["ecommerce", "shopping", "products", "online store"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen flex flex-col">
        <UserProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="bg-gray-900 text-gray-300 py-8 mt-auto">
              <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h3 className="text-white font-bold text-lg mb-4">E-Shop</h3>
                    <p className="text-sm">Your one-stop shop for everything.</p>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                      <li><Link href="/" className="hover:text-white">Home</Link></li>
                      <li><Link href="/about" className="hover:text-white">About</Link></li>
                      <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
                    <p className="text-sm">support@eshop.com</p>
                  </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
                  © 2026 E-Shop. All rights reserved.
                </div>
              </div>
            </footer>
            <ToastContainer
              position="bottom-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}