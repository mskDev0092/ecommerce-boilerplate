"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { AddProductToCatalog } from "../../../graphql/mutations/catalog.mutation"; // Mutation import
import { GET_AUTHENTICATED_USER } from "../../../graphql/queries/user.query";

const SellerDashboard: React.FC = () => {
  const { data: authUserData } = useQuery(GET_AUTHENTICATED_USER);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Electronics",
    imageUrl: "",
  });

  const [addProduct, { loading, error }] = useMutation(AddProductToCatalog);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status === "unauthenticated" || !authUserData) {
      console.error("You must be logged in to add a product.");
      return;
    }

    try {
      await addProduct({
        variables: {
          input: {
            ...formData,
            sellerId: authUserData.user.id, // Accessing the logged-in seller's unique ID
          },
        },
      });
      alert("Product added successfully!");
      setFormData({
        name: "",
        description: "",
        price: "",
        category: "Electronics",
        imageUrl: "",
      }); // Reset form
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 py-4">
        <div className="container mx-auto text-white">
          <h1 className="text-3xl font-bold">
            Welcome {authUserData?.authUser.name} to your Seller Dashboard
          </h1>
          <p className="mt-2">Manage your products and business.</p>
        </div>
      </div>

      <div className="container mx-auto p-6">
        {/* Add Product Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row space-x-4">
              <div className="flex-1">
                <label
                  htmlFor="name"
                  className="block text-gray-700 font-semibold"
                >
                  Product Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex-1">
                <label
                  htmlFor="price"
                  className="block text-gray-700 font-semibold"
                >
                  Price
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-gray-700 font-semibold"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row space-x-4">
              <div className="flex-1">
                <label
                  htmlFor="category"
                  className="block text-gray-700 font-semibold"
                >
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Books">Books</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Beauty">Beauty</option>
                </select>
              </div>

              <div className="flex-1">
                <label
                  htmlFor="imageUrl"
                  className="block text-gray-700 font-semibold"
                >
                  Image URL
                </label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? "Adding Product..." : "Add Product"}
            </button>
          </form>
          {error && (
            <p className="mt-4 text-sm text-red-500">{error.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
