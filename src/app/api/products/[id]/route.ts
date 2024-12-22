import { NextResponse } from "next/server";
import clientPromise from "../../../lib/mongodb"; // MongoDB client connection setup
import { ObjectId } from "mongodb"; // MongoDB ObjectId for querying

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params; // Extract product ID from params

  try {
    const client = await clientPromise; // Connect to MongoDB
    const db = client.db();
    const collection = db.collection("products"); // Your MongoDB collection

    // Ensure that the id is a valid ObjectId for MongoDB
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const product = await collection.findOne({
      _id: new ObjectId(id),
    });

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(product, { status: 200 }); // Return the product as a JSON response
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json(
      { message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
