"use client";

import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      product,
      quantity: 1,
      selectedColor: product.colors[0].name,
      selectedSize: product.sizes[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="relative rounded-2xl overflow-hidden bg-card border border-edge hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5">
        {/* Image Area */}
        <div
          className="relative aspect-[4/5] overflow-hidden"
          style={{ background: product.gradient }}
        >
          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="w-full h-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500">
              {product.category === "watches" && "⌚"}
              {product.category === "bags" && "👜"}
              {product.category === "clothing" && "👔"}
              {product.category === "jewelry" && "💎"}
              {product.category === "shoes" && "👞"}
              {product.category === "accessories" && "🕶️"}
              {product.category === "audio" && "🎧"}
            </span>
          </div>

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3">
              <span
                className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${
                  product.badge === "Sale"
                    ? "bg-red-500/90 text-white"
                    : product.badge === "New"
                    ? "bg-accent text-black"
                    : "bg-orange-500/90 text-white"
                }`}
              >
                {product.badge}
              </span>
            </div>
          )}

          {/* Quick add overlay */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAdd}
              className="w-full py-3 bg-accent hover:bg-accent-hover text-black text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
            >
              {added ? (
                "✓ Added"
              ) : (
                <>
                  <ShoppingBag size={16} />
                  Quick Add
                </>
              )}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-muted uppercase tracking-widest mb-1">
            {product.category}
          </p>
          <h3 className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors duration-300 mb-2 truncate">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < Math.floor(product.rating)
                    ? "fill-accent text-accent"
                    : "text-edge"
                }
              />
            ))}
            <span className="text-xs text-muted ml-1">({product.reviews})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
