import { CartProvider } from "@/app/context/CartContext";
import AuthProvider from "@/app/context/AuthProvider";
import Navbar from "@/app/components/Navbar";
import "./styles/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="container mx-auto p-4">{children}</main>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
