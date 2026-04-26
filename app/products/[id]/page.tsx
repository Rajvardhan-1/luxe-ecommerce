"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
} from "lucide-react";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import ProductCard from "../../components/ProductCard";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="pt-32 pb-16 px-6 text-center min-h-screen">
        <p className="text-5xl mb-4">😕</p>
        <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
        <p className="text-muted mb-6">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-accent hover:text-accent-hover"
        >
          <ArrowLeft size={16} />
          Back to Shop
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity,
      selectedColor: product.colors[selectedColor].name,
      selectedSize: product.sizes[selectedSize],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/products"
            className="hover:text-foreground transition-colors"
          >
            Shop
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* Left - Image */}
          <div className="space-y-4">
            <div
              className="relative aspect-square rounded-3xl overflow-hidden"
              style={{ background: product.gradient }}
            >
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
                    backgroundSize: "32px 32px",
                  }}
                />
              </div>
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[120px] opacity-30">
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
                <div className="absolute top-6 left-6">
                  <span
                    className={`px-4 py-1.5 text-sm font-bold uppercase tracking-wider rounded-full ${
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
            </div>
          </div>

          {/* Right - Info */}
          <div className="flex flex-col">
            <p className="text-xs text-muted uppercase tracking-[0.2em] mb-2">
              {product.category}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-accent text-accent"
                        : "text-edge"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-muted">
                {product.rating} · {product.reviews} reviews
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-muted line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-sm font-semibold rounded">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-muted leading-relaxed mb-8">
              {product.longDescription}
            </p>

            {/* Color Selector */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-3">
                Color:{" "}
                <span className="font-normal text-muted">
                  {product.colors[selectedColor].name}
                </span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((color, i) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(i)}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                      selectedColor === i
                        ? "border-accent scale-110"
                        : "border-edge hover:border-muted"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <p className="text-sm font-semibold mb-3">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size, i) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(i)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedSize === i
                        ? "bg-accent text-black"
                        : "bg-card border border-edge text-muted hover:border-accent/30"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col sm:flex-row items-stretch gap-4 mb-8">
              <div className="flex items-center border border-edge rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-5 py-3 text-muted hover:text-foreground transition-colors"
                >
                  −
                </button>
                <span className="px-4 py-3 text-sm font-semibold min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-5 py-3 text-muted hover:text-foreground transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3 rounded-full font-semibold tracking-wider uppercase text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-accent hover:bg-accent-hover text-black"
                }`}
              >
                {added ? (
                  <>
                    <Check size={18} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    Add to Cart
                  </>
                )}
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-edge">
              {[
                { icon: Truck, label: "Free Shipping" },
                { icon: ShieldCheck, label: "2-Year Warranty" },
                { icon: RotateCcw, label: "Easy Returns" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center gap-2"
                >
                  <Icon size={20} className="text-accent" />
                  <span className="text-xs text-muted">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
