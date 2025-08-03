"use client";

import { useState } from "react";

export default function ProductClient({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.images?.[0]);

  return (
    <div className="bg-white text-gray-900 mt-20">
      <div className="max-w-7xl mx-auto py-12 px-6 md:px-12">
        {/* Header */}
        

        {/* Image + Summary */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Images */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="w-full aspect-[4/3] rounded-xl shadow-sm overflow-hidden border">
              <img
                src={selectedImage}
                alt={product.itemName}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto">
              {product.images?.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 object-cover rounded-md cursor-pointer border ${
                    selectedImage === img ? "ring-2 ring-blue-600" : ""
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="   space-y-4">
            <h1 className="text-2xl md:text-3xl font-semibold mb-10 tracking-tight leading-tight">
          {product.itemName}
        </h1>
            <p className="text-sm uppercase text-gray-500 tracking-widest mb-2">
              {product.category}
            </p>
            <p className="text-lg leading-relaxed text-gray-700">
              <strong className="font-medium">Item Number:</strong> {product.itemNumber}
            </p>
            <p><strong>Scheme:</strong> {product.scheme || "N/A"}</p>
            <p><strong>Area:</strong> {product.areaName}</p>
            <p><strong>Dimensions:</strong> {product.dimensions}</p>
            <p><strong>Material Finish:</strong> {product.materialFinish}</p>
            <p><strong>Upholstery:</strong> {product.upholstery}</p>
            <p><strong>Color:</strong> {product.color}</p>
            <p><strong>Seat Height:</strong> {product.seatHeight || "-"}</p>
            <p><strong>Arm Height:</strong> {product.armHeight || "-"}</p>
            <p><strong>Abrasion:</strong> {product.abrasion || "-"}</p>
            <p><strong>Cushion Content:</strong> {product.cushionContent || "-"}</p>

            {product.notes && (
              <div className="text-sm text-gray-600 pt-4 border-t">
                <strong>Notes:</strong> {product.notes}
              </div>
            )}
          </div>
        </div>

        {/* Vendors */}
        {product.vendors?.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold mb-4">Vendor Information</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {product.vendors.map((v, i) => (
                <div key={i} className="p-4 bg-gray-50 rounded-lg border shadow-sm space-y-1">
                  <p className="font-medium">{v.name}</p>
                  {v.contact && <p>Contact: {v.contact}</p>}
                  {v.email && (
                    <p>
                      Email:{" "}
                      <a
                        href={`mailto:${v.email}`}
                        className="text-blue-600 underline"
                      >
                        {v.email}
                      </a>
                    </p>
                  )}
                  {v.phone && <p>Phone: {v.phone}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Attributes */}
        {product.attributes?.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold mb-4">Additional Details</h2>
            <ul className="grid sm:grid-cols-2 gap-4 text-gray-700">
              {product.attributes.map((attr, i) => (
                <li key={i} className="flex items-start">
                  <span className="font-semibold w-40">{attr.label}:</span>
                  <span>{attr.value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
