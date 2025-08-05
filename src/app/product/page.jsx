import ProductGrid from "@/components/products/ProductGrid";
import CategoryFilterWrapper from "@/components/CategoryFilterWrapper";

export default async function Page({ searchParams }) {
  const category = searchParams?.category || "";
  let products = [];

  const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  try {
    const res = await fetch(
      `http://localhost:3000/api/products${
        category ? `?category=${category}` : ""
      }`,
      { cache: "no-store" }
    );
    const data = await res.json();
    products = data.products || [];
  } catch (error) {
    console.error("Error fetching products:", error.message);
  }

  return (
    <div className="px-6 py-6">
      <img
        src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80"
        alt="Hero"
        className="w-full h-[50vh] object-cover rounded-b-lg my-6"
      />

      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-semibold text-[#002C52] my-6">
          Irvine <br /> Products
        </h1>

        <hr className="border-t border my-8" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Category Filter */}
          <aside>
            <CategoryFilterWrapper />
          </aside>

          {/* Product Grid */}
          <main className="md:col-span-3">
            <ProductGrid products={products} />
          </main>
        </div>
      </div>
    </div>
  );
}
