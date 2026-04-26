"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { products, categories } from "./data/products";
import ProductCard from "./components/ProductCard";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const trendingProducts = products.slice(0, 8);
  const featuredCategories = categories.filter((c) => c.slug !== "all");

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 20% 50%, rgba(201, 169, 110, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(201, 169, 110, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(201, 169, 110, 0.05) 0%, transparent 50%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 mb-8">
              <Sparkles size={14} className="text-accent" />
              <span className="text-xs tracking-widest uppercase text-accent">
                New Collection 2026
              </span>
            </div>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6 animate-fade-in-up stagger-1">
            Elevate Your
            <br />
            <span className="text-accent">Style</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2">
            Discover a curated collection of premium lifestyle goods,
            crafted with exceptional quality and timeless design.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up stagger-3">
            <Link
              href="/products"
              className="group px-8 py-4 bg-accent hover:bg-accent-hover text-black font-semibold tracking-wider uppercase text-sm rounded-full transition-all duration-300 flex items-center gap-2 hover:gap-3"
            >
              Shop Collection
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/products"
              className="px-8 py-4 border border-edge hover:border-accent/50 text-foreground font-semibold tracking-wider uppercase text-sm rounded-full transition-all duration-300"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-accent/50 to-transparent" />
        </div>
      </section>

      {/* Features Bar */}
      <section className="border-y border-edge bg-card">
        <div className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: Truck, text: "Free Shipping Over $200" },
            { icon: ShieldCheck, text: "2-Year Warranty" },
            { icon: RotateCcw, text: "30-Day Returns" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center justify-center gap-3">
              <Icon size={20} className="text-accent" />
              <span className="text-sm text-muted tracking-wide">{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Shop by Category
            </h2>
            <p className="text-muted max-w-lg mx-auto">
              Browse our carefully curated categories of luxury essentials
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredCategories.map((cat, index) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group relative rounded-2xl overflow-hidden border border-edge hover:border-accent/30 bg-card transition-all duration-500 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="p-8 text-center">
                  <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                    {cat.icon}
                  </span>
                  <h3 className="text-sm font-semibold tracking-widest uppercase text-muted group-hover:text-accent transition-colors">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-24 px-6 bg-card border-y border-edge">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                Trending Now
              </h2>
              <p className="text-muted">Our most popular pieces this season</p>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-2 text-sm text-accent hover:text-accent-hover transition-colors tracking-wider uppercase"
            >
              View All
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm text-accent tracking-wider uppercase"
            >
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201, 169, 110, 0.08) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight">
            Crafted for Those Who
            <br />
            <span className="text-accent">Appreciate the Finest</span>
          </h2>
          <p className="text-muted text-lg mb-10 max-w-xl mx-auto">
            Every piece in our collection tells a story of exceptional
            craftsmanship and attention to detail.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-hover text-black font-semibold tracking-wider uppercase text-sm rounded-full transition-all duration-300"
          >
            Discover More
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 bg-card border-t border-edge">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Join the LUXE Circle
          </h2>
          <p className="text-muted mb-8">
            Subscribe for exclusive offers, new arrivals, and styling inspiration.
          </p>
          {subscribed ? (
            <div className="animate-fade-in text-accent font-semibold">
              ✓ Thank you for subscribing!
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSubscribed(true);
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-full bg-elevated border border-edge text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors text-sm"
                required
              />
              <button
                type="submit"
                className="px-8 py-3 bg-accent hover:bg-accent-hover text-black font-semibold tracking-wider uppercase text-sm rounded-full transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
