"use client";

import { useRouter } from "next/navigation";
import { FaShoppingCart, FaEye } from "react-icons/fa";
import { useState } from "react";
import AddToCart from "../AddToCart";

export default function ProductCard({
  images = [],
  itemName,
  slug,
  category,
  dimensions,
}) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  const mainImage = images?.[0];

  const handleView = (e) => {
    e.stopPropagation();
    router.push(`/product/${slug}`);
  };

   

  return (
    <div
      onClick={handleView}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cursor-pointer  bg-gray-50 rounded-lg shadow-sm overflow-hidden relative hover:shadow-md transition"
    >
      <span className="text-xs absolute m-2 bg-blue-100 text-[#002C52] px-2 py-1 rounded-full">
        {category}
      </span>
      {/* Product Image */}
      {mainImage ? (
        <img
          src={mainImage}
          alt={itemName}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
          No image
        </div>
      )}

      {/* Action Buttons (on hover) */}

      {/* Product Info */}
      <div className="p-4 space-y-1 text-sm text-gray-700">
        <h3 className="text-base font-semibold text-gray-800">{itemName}</h3>

        {dimensions && (
          <p className="text-xs text-gray-500">Size: {dimensions}</p>
        )}
      </div>

      <div className="flex px-4 pb-4 items-center justify-between  ">
        <button
          onClick={handleView}
          className="flex items-center gap-1 bg-white text-gray-800 text-sm px-3 py-1 rounded-md shadow hover:bg-gray-100"
        >
          <FaEye className="text-xs" />
          View
        </button>
       
          <div className="flex items-center gap-1">
            <AddToCart
              product={{ images, itemName, slug, category, dimensions }}
            />
          </div>
       </div>
    </div>
  );
}
