import { connectDB } from "@/lib/mongoose";
import { FurnitureProduct } from "@/models/FurnitureProduct";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const query = category ? { category } : {};

    const products = await FurnitureProduct.find(query)
      .select("itemName slug category dimensions images")
      .lean();

    return Response.json({ success: true, products });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return Response.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
