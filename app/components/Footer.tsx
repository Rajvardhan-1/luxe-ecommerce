import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-edge bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold tracking-[0.3em] text-accent mb-4">
              LUXE
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Curating the finest luxury goods for the discerning individual.
              Quality craftsmanship meets timeless design.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-foreground mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              {["New Arrivals", "Best Sellers", "Watches", "Jewelry", "Clothing"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="/products"
                      className="text-sm text-muted hover:text-accent transition-colors duration-300"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-foreground mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {["About Us", "Careers", "Press", "Sustainability", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-sm text-muted hover:text-accent transition-colors duration-300 cursor-pointer">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-foreground mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {["FAQ", "Shipping & Returns", "Size Guide", "Track Order", "Gift Cards"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-sm text-muted hover:text-accent transition-colors duration-300 cursor-pointer">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-edge flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © 2026 LUXE. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <span
                key={item}
                className="text-xs text-muted hover:text-accent transition-colors cursor-pointer"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
