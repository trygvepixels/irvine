import { connectDB } from "@/lib/mongoose";
import { FurnitureProduct } from "@/models/FurnitureProduct";
import slugify from "slugify";

// GET /api/products?category=Seating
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
  } catch (err) {
    return Response.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

// POST /api/products
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    const slug = slugify(body.itemName, { lower: true, strict: true });
    const product = await FurnitureProduct.create({ ...body, slug });

    return Response.json({ success: true, product });
  } catch (err) {
    console.error("Product creation error:", err);
    return Response.json({ success: false, message: "Failed to add product" }, { status: 500 });
  }
}
