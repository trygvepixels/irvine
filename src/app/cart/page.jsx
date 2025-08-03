'use client';

import { useCartStore } from '@/lib/cartStore';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { items, remove, updateQty, updateSize } = useCartStore();
  const router = useRouter();

  const subtotal = items.reduce((sum, p) => sum + (Number(p.price) || 0) * p.qty, 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  return (
    <div className="p-4 sm:p-6 mt-20 max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">🛒 Cart ({items.length})</h2>

      {items.length === 0 ? (
        <div className="text-center py-20 text-gray-500 text-sm">Your cart is empty.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
          {/* Left - Product List */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item._id + item.selectedSize}
                className="bg-white rounded-lg shadow border flex flex-col sm:flex-row p-4 gap-4"
              >
                {/* Image */}
                <img
                  src={item.images?.[0] || '/placeholder.jpg'}
                  alt={item.itemName}
                  className="w-28 h-28 object-cover rounded border"
                />

                {/* Details */}
                <div className="flex-1 space-y-2 text-sm">
                  <div>
                    <h3 className="text-base font-semibold text-gray-800">{item.itemName}</h3>
                    <p className="text-gray-500">Color: {item.color}</p>
                    {item.selectedSize && <p className="text-gray-500">Size: {item.selectedSize}</p>}
                  </div>

                  {/* Size Selector */}
                  {item.sizes?.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {item.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => updateSize(item._id, size)}
                          className={`px-3 py-1 text-xs border rounded ${
                            item.selectedSize === size
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'text-gray-700 border-gray-300 hover:border-blue-600'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Quantity Control */}
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => updateQty(item._id, item.qty - 1)}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item._id, item.qty + 1)}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm"
                    >
                      +
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 mt-2 text-xs text-blue-600 font-medium">
                    <button onClick={() => remove(item._id)} className="hover:underline">
                      Remove
                    </button>
                    <button className="hover:underline">Save for later</button>
                  </div>
                </div>

                {/* Price */}
                <div className="sm:text-right">
                  <p className="text-lg font-semibold text-gray-800">
                    ₹{(item.price * item.qty).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Summary */}
          <div className="bg-white rounded-lg shadow border p-6 sticky top-24 h-fit">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Price Details</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>
              <hr />
              <div className="flex justify-between text-base font-medium text-gray-900 pt-2">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => router.push('/checkout')}
              className="mt-6 w-full bg-[#e88a1e]   transition text-white py-3 rounded-md text-sm font-medium"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
