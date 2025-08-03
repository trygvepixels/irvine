import { connectDB } from "@/lib/mongoose";
import { FurnitureProduct } from "@/models/FurnitureProduct";
import { notFound } from "next/navigation";
import ProductClient from "./ProductClient.jsx"; // client component

export default async function ProductPage({ params }) {
  await connectDB();
  const product = await FurnitureProduct.findOne({ slug: params.slug }).lean();
  if (!product) return notFound();

  return <ProductClient product={product} />;
}
