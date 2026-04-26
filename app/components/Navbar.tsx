"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-bold tracking-[0.3em] text-accent group-hover:text-accent-hover transition-colors">
            LUXE
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-sm tracking-widest uppercase text-muted hover:text-foreground transition-colors duration-300"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-sm tracking-widest uppercase text-muted hover:text-foreground transition-colors duration-300"
          >
            Shop
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/products"
            className="p-2 rounded-full hover:bg-edge transition-colors"
            aria-label="Search products"
          >
            <Search size={20} className="text-muted hover:text-foreground transition-colors" />
          </Link>
          <Link
            href="/cart"
            className="relative p-2 rounded-full hover:bg-edge transition-colors"
            aria-label="Shopping cart"
          >
            <ShoppingBag size={20} className="text-muted hover:text-foreground transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-black text-xs font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <Link href="/cart" className="relative p-2" aria-label="Shopping cart">
            <ShoppingBag size={20} className="text-foreground" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-black text-xs font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X size={24} className="text-foreground" />
            ) : (
              <Menu size={24} className="text-foreground" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass animate-fade-in border-t border-edge">
          <div className="flex flex-col px-6 py-6 gap-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="text-sm tracking-widest uppercase text-muted hover:text-foreground transition-colors py-2"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="text-sm tracking-widest uppercase text-muted hover:text-foreground transition-colors py-2"
            >
              Shop
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
