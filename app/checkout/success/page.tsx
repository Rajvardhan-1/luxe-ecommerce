"use client";

import Link from "next/link";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const params = useSearchParams();
  const paymentId = params.get("payment_id") || "N/A";
  const orderId = params.get("order_id") || `ORD-${Date.now().toString(36).toUpperCase()}`;
  const method = params.get("method");

  return (
    <div className="pt-32 pb-16 px-6 min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full text-center">
        {/* Success Animation */}
        <div className="relative mb-8 inline-block">
          <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mx-auto animate-pulse-glow">
            <CheckCircle size={48} className="text-green-400" />
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-3">Payment Successful!</h1>
        <p className="text-muted mb-8">
          Thank you for your purchase. Your order has been confirmed and will be
          shipped shortly.
        </p>

        {/* Order Details */}
        <div className="rounded-2xl bg-card border border-edge p-6 text-left mb-8 space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Order ID</span>
            <span className="font-mono font-semibold text-xs">{orderId}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Payment ID</span>
            <span className="font-mono font-semibold text-xs">{paymentId}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Payment Method</span>
            <span className="font-semibold">
              {method === "upi" ? "UPI" : "Razorpay"}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Status</span>
            <span className="text-green-400 font-semibold flex items-center gap-1">
              <CheckCircle size={14} /> Confirmed
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="flex items-start gap-3 rounded-xl bg-elevated border border-edge p-4 mb-8 text-left">
          <Package size={20} className="text-accent mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted leading-relaxed">
            A confirmation email has been sent. You can track your order status
            from your account dashboard. Expected delivery: 3-5 business days.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/products"
            className="flex-1 py-3 px-6 bg-accent hover:bg-accent-hover text-black font-semibold tracking-wider uppercase text-sm rounded-full transition-colors flex items-center justify-center gap-2"
          >
            Continue Shopping
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/"
            className="flex-1 py-3 px-6 border border-edge hover:border-accent/30 text-foreground font-semibold tracking-wider uppercase text-sm rounded-full transition-colors flex items-center justify-center"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-muted">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
