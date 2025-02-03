"use client";

import { useState, useEffect } from "react";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation"; // ✅ Import Next.js router
import { LOGIN } from "../../../../app/graphql/mutations/user.mutation";
import client from "../../../../lib/apolloAuthClient";
import Link from "next/link";

interface LoginFormData {
  email: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const router = useRouter(); // ✅ Initialize Next.js router
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [login, { data, loading, error }] = useMutation(LOGIN, {
    client,
  });

  useEffect(() => {
    if (data?.login) {
      console.log("Logged in user:", data.login);

      // ✅ Check if the user is a seller and redirect
      if (data.login.role === "SELLER") {
        router.push("/dashboard"); // Redirect to dashboard
      } else {
        router.push("/home"); // Redirect to home for normal users
      }
    }
  }, [data, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ variables: { input: formData } });
    } catch (err) {
      console.error("Error during login:", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-semibold text-center text-black mb-6">
          Log In
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? "Logging In..." : "Log In"}
          </button>
        </form>
        {error && <p className="mt-4 text-sm text-red-500">{error.message}</p>}
        <p className="mt-6 text-center text-gray-600">
          Don’t have an account?{" "}
          <Link href="/sign-up" className="text-blue-500 hover:underline">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
