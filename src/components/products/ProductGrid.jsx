import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard
            key={product._id}
            images={product.images}
            itemName={product.itemName}
            slug={product.slug}
            category={product.category}
            dimensions={product.dimensions}
          />
        ))
      ) : (
        <p className="text-gray-500">No products found.</p>
      )}
    </div>
  );
}
