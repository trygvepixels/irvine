'use client';

import Image from 'next/image';
import woodChair from '@/assets/products/i1.png'; // Replace with your actual image

export default function ProductDetailsPage() {
  return (
    <div className="px-6 max-w-7xl mx-auto py-10 mt-20">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        Home &gt; Product &gt; Wood Frame Dining Chair
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Product Image */}
        <div className="bg-gray-100 rounded-xl p-4">
          <Image
            src={woodChair}
            alt="Wood Frame Dining Chair"
            className="rounded-xl object-contain"
            width={600}
            height={600}
          />
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-3xl font-bold">Wood Frame Dining Chair</h1>

          {/* Ratings */}
          <div className="flex items-center mt-2 text-sm text-gray-600">
            <span className="text-yellow-500 text-lg">★</span>
            <span className="ml-1">4.8</span>
            <span className="mx-2">|</span>
            <span>40 Reviews</span>
            <span className="mx-2">|</span>
            <span>1,500 Sold</span>
          </div>

          {/* Price */}
          <div className="mt-4 text-3xl font-bold text-black">
            $400.00
            <span className="text-gray-500 text-lg line-through ml-3">
              $480.00
            </span>
          </div>

          {/* Select Size */}
          <div className="mt-6">
            <h3 className="text-sm font-medium mb-2">Select Size</h3>
            <div className="flex gap-2">
              <button className="border px-4 py-1 rounded-full text-sm bg-black text-white">
                Standard
              </button>
            </div>
          </div>

          {/* Select Color */}
          <div className="mt-6">
            <h3 className="text-sm font-medium mb-2">Select Color</h3>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full border" style={{ backgroundColor: '#1B3A5D' }} />
              <div className="w-6 h-6 rounded-full border" style={{ backgroundColor: '#825E3A' }} />
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-1">Descriptions</h3>
            <p className="text-sm text-gray-700">
              This Wood Frame Dining Chair is built to Hilton's FF&E specifications and
              designed for durability, comfort, and timeless aesthetic. It features a tight
              upholstered seat pad and a vertical grain curved wood back, finished in
              Sap Walnut 8221-12.
            </p>
          </div>

          {/* Shipping */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-1">Shipping Information</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li><strong>Shipping:</strong> Free Expeditions International</li>
              <li><strong>Estimated:</strong> 17–20 July 2025</li>
              <li><strong>Delivery:</strong> From Toronto, Ontario, Canada</li>
              <li><strong>Payment:</strong> VISA / MasterCard / PayPal</li>
            </ul>
          </div>

          {/* Details */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-1">Product Details</h3>
            <ul className="list-disc list-inside text-sm text-gray-700">
              <li>Solid Wood Frame – Sap Walnut Finish</li>
              <li>Tight Upholstered Cushion</li>
              <li>Curved Vertical Grain Back</li>
              <li>Fire Rated – NFPA 260 / CAL117</li>
              <li>Minimum 2.2 Density HR Foam</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <button className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2 rounded-full">
              Add to Cart
            </button>
            <button className="border px-6 py-2 rounded-full text-sm">Wishlist</button>
          </div>
        </div>
      </div>

      {/* Best Sellers */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-4">Best Seller</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: 'T-Shirt Basic Oversize White', price: 40 },
            { title: 'Erigo Sock Gigas Maroon', price: 30 },
            { title: 'CargoPants Light Color', price: 29.8 },
            { title: 'Erigo Hoodie Kagoshima Dark', price: 29.12 },
          ].map((item, i) => (
            <div
              key={i}
              className="border p-4 rounded-lg text-center text-sm bg-white hover:shadow-md transition"
            >
              <div className="bg-gray-200 h-40 mb-2 rounded-md" />
              <p>{item.title}</p>
              <p className="font-bold mt-1">${item.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
