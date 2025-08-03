// app/product/[slug]/page.tsx
'use client';

import Image from 'next/image';
import woodChair from '@/assets/img.png'; // Replace with your actual image
import { notFound } from 'next/navigation';

const productData = {
  'wood-frame-dining-chair': {
    title: 'Wood Frame Dining Chair',
    price: 400.0,
    originalPrice: 480.0,
    rating: 4.8,
    reviews: 40,
    sold: 1500,
    sizes: ['Standard'],
    colors: ['#1B3A5D', '#825E3A'],
    shippingInfo: {
      method: 'Free Expeditions International',
      estimated: '17–20 July 2025',
      location: 'From Toronto, Ontario, Canada',
      paymentMethods: ['visa', 'mastercard', 'paypal'],
    },
    description: `This Wood Frame Dining Chair is built to Hilton's FF&E specifications and designed for durability, comfort, and timeless aesthetic. It features a tight upholstered seat pad and a vertical grain curved wood back, finished in Sap Walnut 8221-12.`,
    details: [
      'Solid Wood Frame – Sap Walnut Finish',
      'Tight Upholstered Cushion',
      'Curved Vertical Grain Back',
      'Fire Rated – NFPA 260 / CAL117',
      'Minimum 2.2 Density HR Foam',
    ],
    image: woodChair,
    bestSellers: [
      { title: 'T-Shirt Basic Oversize White', price: 40 },
      { title: 'Erigo Sock Gigas Maroon', price: 30 },
      { title: 'CargoPants Light Color', price: 29.8 },
      { title: 'Erigo Hoodie Kagoshima Dark', price: 29.12 },
    ],
  },
};

export default function ProductPage({ params }) {
  const product = productData[params.slug];
  if (!product) return notFound();

  return (
    <div className="px-6 max-w-7xl mx-auto py-10">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        Home &gt; Product &gt; {product.title}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Product Image */}
        <div className="bg-gray-100 rounded-xl p-4">
          <Image
            src={product.image}
            alt={product.title}
            className="rounded-xl object-contain"
            width={600}
            height={600}
          />
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-3xl font-bold">{product.title}</h1>

          {/* Ratings */}
          <div className="flex items-center mt-2 text-sm text-gray-600">
            <span className="text-yellow-500 text-lg">★</span>
            <span className="ml-1">{product.rating}</span>
            <span className="mx-2">|</span>
            <span>{product.reviews} Reviews</span>
            <span className="mx-2">|</span>
            <span>{product.sold} Sold</span>
          </div>

          {/* Price */}
          <div className="mt-4 text-3xl font-bold text-black">
            ${product.price.toFixed(2)}
            <span className="text-gray-500 text-lg line-through ml-3">
              ${product.originalPrice.toFixed(2)}
            </span>
          </div>

          {/* Select Size */}
          <div className="mt-6">
            <h3 className="text-sm font-medium mb-2">Select Size</h3>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className="border px-4 py-1 rounded-full text-sm hover:bg-black hover:text-white transition"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Select Color */}
          <div className="mt-6">
            <h3 className="text-sm font-medium mb-2">Select Color</h3>
            <div className="flex gap-3">
              {product.colors.map((color, idx) => (
                <div
                  key={idx}
                  className="w-6 h-6 rounded-full border"
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-1">Descriptions</h3>
            <p className="text-sm text-gray-700">{product.description}</p>
          </div>

          {/* Shipping */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-1">Shipping Information</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>
                <strong>Shipping:</strong> {product.shippingInfo.method}
              </li>
              <li>
                <strong>Estimated:</strong> {product.shippingInfo.estimated}
              </li>
              <li>
                <strong>Delivery:</strong> {product.shippingInfo.location}
              </li>
              <li>
                <strong>Payment:</strong> VISA / MasterCard / PayPal
              </li>
            </ul>
          </div>

          {/* Details */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-1">Product Details</h3>
            <ul className="list-disc list-inside text-sm text-gray-700">
              {product.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>

          {/* Add to Cart */}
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
          {product.bestSellers.map((item, i) => (
            <div
              key={i}
              className="border p-4 rounded-lg text-center text-sm bg-white hover:shadow-md transition"
            >
              <div className="bg-gray-200 h-40 mb-2 rounded-md"></div>
              <p>{item.title}</p>
              <p className="font-bold mt-1">${item.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
