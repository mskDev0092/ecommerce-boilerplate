// Import the CartProvider from the CartContext file in the context directory.
// This is used to provide a shared cart state across the application.
import { CartProvider } from "@/context/CartContext";
import { UserProvider } from "@auth0/nextjs-auth0/client";
// Import the Navbar component, which is used to display the navigation bar.
import Navbar from "@/components/Navbar";

// Import global CSS styles for the application.
import "../styles/globals.css";

// Define the RootLayout component, which serves as the root layout for the application.
// It accepts a "children" prop, which represents the nested components inside this layout.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode; // TypeScript type annotation to specify that "children" is a ReactNode.
}) {
  return (
    // Define the structure of the HTML document with a language attribute set to "en" (English).
    <html lang="en">
      <body className="bg-gray-50">
        {" "}
        {/* Set a light gray background color for the body using Tailwind CSS classes. */}
        {/* Wrap the content with the CartProvider to make cart-related state available throughout the application. */}
        <CartProvider>
          {/* Include the Navbar at the top of the page. */}
          <Navbar />
          {/* Render the "children" prop inside a main element, with some styling for padding and centered content. */}

          <UserProvider>
            <main className="container mx-auto p-4">{children}</main>
          </UserProvider>
        </CartProvider>
      </body>
    </html>
  );
}
