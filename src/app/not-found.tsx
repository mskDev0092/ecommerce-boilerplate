"use client";

import Link from "next/link";
import Image from "next/image";
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-4 sm:px-6 lg:px-8">
      {/* Illustration */}
      <Image
        src="/images/not-found.gif"
        alt="Not Found Illustration"
        width={500}
        height={500}
        className="w-full max-w-xs sm:max-w-md lg:max-w-lg mb-8"
      />

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
        Oops! Page Not Found
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-600 mb-6">
        The page you are looking for does not exist or has been moved.
      </p>

      {/* Back to Home Button */}
      <Link
        href="/"
        className="px-6 py-3 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
}
