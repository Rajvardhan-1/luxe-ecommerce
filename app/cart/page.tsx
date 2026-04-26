"use client";

import Link from "next/link";
import { Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, cartTotal } =
    useCart();

  const shipping = cartTotal > 200 ? 0 : 15;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-16 px-6 min-h-screen flex flex-col items-center justify-center text-center">
        <div className="text-7xl mb-6 animate-float">🛒</div>
        <h1 className="text-3xl font-bold mb-3">Your Cart is Empty</h1>
        <p className="text-muted mb-8 max-w-sm">
          Looks like you haven&apos;t added anything to your cart yet.
          Explore our collection to find something you love.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-hover text-black font-semibold tracking-wider uppercase text-sm rounded-full transition-colors"
        >
          <ShoppingBag size={18} />
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 px-6 min-h-screen">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">Shopping Cart</h1>
            <p className="text-muted mt-1">
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-sm text-muted hover:text-red-400 transition-colors"
          >
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                className="flex gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-card border border-edge hover:border-edge transition-colors"
              >
                {/* Image */}
                <div
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl flex-shrink-0 flex items-center justify-center"
                  style={{ background: item.product.gradient }}
                >
                  <span className="text-3xl sm:text-4xl opacity-40">
                    {item.product.category === "watches" && "⌚"}
                    {item.product.category === "bags" && "👜"}
                    {item.product.category === "clothing" && "👔"}
                    {item.product.category === "jewelry" && "💎"}
                    {item.product.category === "shoes" && "👞"}
                    {item.product.category === "accessories" && "🕶️"}
                    {item.product.category === "audio" && "🎧"}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <Link
                      href={`/products/${item.product.id}`}
                      className="text-sm sm:text-base font-semibold hover:text-accent transition-colors truncate block"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-muted mt-1">
                      {item.selectedColor} · {item.selectedSize}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity */}
                    <div className="flex items-center border border-edge rounded-full overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="px-3 py-1.5 text-sm text-muted hover:text-foreground transition-colors"
                      >
                        −
                      </button>
                      <span className="px-3 py-1.5 text-sm font-semibold min-w-[2.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="px-3 py-1.5 text-sm text-muted hover:text-foreground transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm sm:text-base font-bold">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-muted hover:text-red-400 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-hover transition-colors mt-4"
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-card border border-edge p-6 sticky top-28">
              <h2 className="text-lg font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-semibold">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? (
                      <span className="text-green-400">Free</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Estimated Tax</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>

                {shipping > 0 && (
                  <p className="text-xs text-muted pt-2">
                    Add ${(200 - cartTotal).toFixed(2)} more for free shipping
                  </p>
                )}

                <div className="border-t border-edge pt-4 mt-4">
                  <div className="flex justify-between text-base">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-accent">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full mt-6 py-4 bg-accent hover:bg-accent-hover text-black font-semibold tracking-wider uppercase text-sm rounded-full transition-colors block text-center"
              >
                Proceed to Checkout
              </Link>

              <p className="text-xs text-muted text-center mt-4">
                Secure checkout via Razorpay & UPI
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
