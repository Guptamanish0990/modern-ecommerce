// src/components/WishlistDrawer.tsx
"use client";

import { useMemo } from "react";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import productsData from "@/data/products.json";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WishlistDrawer({ isOpen, onClose }: WishlistDrawerProps) {
  const wishlistItems = useWishlistStore((s) => s.items);
  const removeFromWishlist = useWishlistStore((s) => s.removeItem);
  const addToCart = useCartStore((s) => s.addItem);

  // ✅ Make IDs unique so React keys are unique
  const uniqueIds = useMemo(
    () => Array.from(new Set(wishlistItems)),
    [wishlistItems]
  );

  const wishlistProducts = useMemo(
    () =>
      uniqueIds
        .map((id) => productsData.find((p) => p.id === id))
        .filter(Boolean)
        .map((p) => ({
          ...p!,
          price: Math.round(p!.price * 83),
          originalPrice: p!.originalPrice ? Math.round(p!.originalPrice * 83) : undefined,
        })),
    [uniqueIds]
  );

  const handleAddToCart = (product: any) => {
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
    removeFromWishlist(product.id);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-50">
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold">Wishlist</h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {wishlistProducts.length === 0 ? (
            <div className="flex-1 grid place-items-center text-center">
              <div>
                <div className="text-6xl mb-4">❤️</div>
                <h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
                <p className="text-gray-600 mb-4">Save your favorite items here!</p>
                <button onClick={onClose} className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600">
                  Start Shopping
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto space-y-4">
              {wishlistProducts.map((product) => (
                <div key={product.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                    onError={(e) => {
                      e.currentTarget.src = "https://placehold.co/100x100/667eea/white?text=Product";
                    }}
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm mb-1">{product.name}</h4>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-indigo-600 font-semibold">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      {product.originalPrice && (
                        <span className="text-gray-400 line-through text-xs">
                          ₹{product.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="flex-1 bg-indigo-500 text-white text-xs py-1.5 px-3 rounded-lg hover:bg-indigo-600"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => removeFromWishlist(product.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                        aria-label="Remove from wishlist"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
