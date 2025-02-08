// layout.ts
"use client";

import { ApolloProvider } from "@apollo/client";
import catalogClient from "@/lib/apolloCatalogClient"; // Adjust the import path accordingly
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import "../styles/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <ApolloProvider client={catalogClient}>
          <CartProvider>
            <Navbar />
            <main className="container mx-auto p-4 sm:p-6 lg:px-16 xl:px-24">
              {children}
            </main>
          </CartProvider>
        </ApolloProvider>
      </body>
    </html>
  );
}
