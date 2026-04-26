"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CreditCard, Smartphone, Shield, Lock, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

type PaymentMethod = "razorpay" | "upi";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, cartTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("razorpay");
  const [processing, setProcessing] = useState(false);
  const [upiId, setUpiId] = useState("");
  const [upiApp, setUpiApp] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pincode: "" });

  const shipping = cartTotal > 200 ? 0 : 15;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-16 px-6 min-h-screen flex flex-col items-center justify-center text-center">
        <p className="text-5xl mb-4">🛒</p>
        <h1 className="text-2xl font-bold mb-2">No Items to Checkout</h1>
        <p className="text-muted mb-6">Add items to your cart first.</p>
        <Link href="/products" className="px-6 py-3 bg-accent hover:bg-accent-hover text-black font-semibold rounded-full text-sm uppercase tracking-wider transition-colors">Shop Now</Link>
      </div>
    );
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });
  const valid = form.name && form.email && form.phone && form.address && form.city && form.pincode;

  const loadRazorpay = (): Promise<boolean> => new Promise((res) => {
    if (window.Razorpay) { res(true); return; }
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => res(true);
    s.onerror = () => res(false);
    document.body.appendChild(s);
  });

  const handleRazorpay = async () => {
    setProcessing(true);
    const ok = await loadRazorpay();
    if (!ok) { alert("Razorpay SDK failed to load."); setProcessing(false); return; }
    const r = await fetch("/api/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: total }) });
    const order = await r.json();
    const rzp = new window.Razorpay({
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_XXXXXXXXXXXXXX",
      amount: order.amount, currency: order.currency, name: "LUXE Store", description: `Order ${order.id}`, order_id: order.id,
      handler: () => { clearCart(); router.push(`/checkout/success?payment_id=rzp_${Date.now()}&order_id=${order.id}`); },
      prefill: { name: form.name, email: form.email, contact: form.phone },
      theme: { color: "#c9a96e" },
      modal: { ondismiss: () => setProcessing(false) },
    });
    rzp.open();
  };

  const handleUpi = () => {
    if (!upiId && !upiApp) { alert("Select a UPI app or enter UPI ID."); return; }
    setProcessing(true);
    setTimeout(() => { clearCart(); router.push(`/checkout/success?payment_id=upi_${Date.now()}&method=upi`); }, 2000);
  };

  const pay = () => paymentMethod === "razorpay" ? handleRazorpay() : handleUpi();

  const upiApps = [
    { id: "paytm", name: "Paytm", color: "#00BAF2", icon: "₱" },
    { id: "gpay", name: "Google Pay", color: "#4285F4", icon: "G" },
    { id: "phonepe", name: "PhonePe", color: "#5F259F", icon: "₽" },
    { id: "bhim", name: "BHIM UPI", color: "#00897B", icon: "B" },
  ];

  const inputCls = "w-full px-4 py-3 rounded-xl bg-elevated border border-edge text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors text-sm";

  return (
    <div className="pt-24 pb-16 px-6 min-h-screen">
      <div className="mx-auto max-w-6xl">
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Cart
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold mb-10">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping */}
            <div className="rounded-2xl bg-card border border-edge p-6">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-accent text-black text-sm font-bold flex items-center justify-center">1</span>
                Shipping Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="name" value={form.name} onChange={onChange} placeholder="Full Name" className={inputCls} />
                <input name="email" type="email" value={form.email} onChange={onChange} placeholder="Email" className={inputCls} />
                <input name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="Phone" className={inputCls} />
                <input name="pincode" value={form.pincode} onChange={onChange} placeholder="PIN Code" className={inputCls} />
                <input name="address" value={form.address} onChange={onChange} placeholder="Street Address" className={`${inputCls} sm:col-span-2`} />
                <input name="city" value={form.city} onChange={onChange} placeholder="City" className={inputCls} />
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-2xl bg-card border border-edge p-6">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-accent text-black text-sm font-bold flex items-center justify-center">2</span>
                Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <button onClick={() => setPaymentMethod("razorpay")} className={`relative flex items-center gap-4 p-5 rounded-xl border-2 transition-all text-left ${paymentMethod === "razorpay" ? "border-accent bg-accent/5" : "border-edge hover:border-accent/30 bg-elevated"}`}>
                  {paymentMethod === "razorpay" && <CheckCircle2 size={18} className="absolute top-3 right-3 text-accent" />}
                  <div className="w-12 h-12 rounded-xl bg-[#2B84EA] flex items-center justify-center"><CreditCard size={22} className="text-white" /></div>
                  <div><p className="font-semibold text-sm">Razorpay</p><p className="text-xs text-muted mt-0.5">Cards, Net Banking, Wallets</p></div>
                </button>
                <button onClick={() => setPaymentMethod("upi")} className={`relative flex items-center gap-4 p-5 rounded-xl border-2 transition-all text-left ${paymentMethod === "upi" ? "border-accent bg-accent/5" : "border-edge hover:border-accent/30 bg-elevated"}`}>
                  {paymentMethod === "upi" && <CheckCircle2 size={18} className="absolute top-3 right-3 text-accent" />}
                  <div className="w-12 h-12 rounded-xl bg-[#5F259F] flex items-center justify-center"><Smartphone size={22} className="text-white" /></div>
                  <div><p className="font-semibold text-sm">UPI Payment</p><p className="text-xs text-muted mt-0.5">Paytm, GPay, PhonePe, BHIM</p></div>
                </button>
              </div>

              {paymentMethod === "razorpay" && (
                <div className="animate-fade-in rounded-xl bg-elevated border border-edge p-5">
                  <div className="flex items-start gap-3">
                    <Shield size={20} className="text-accent mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold mb-1">Secure Payment via Razorpay</p>
                      <p className="text-xs text-muted leading-relaxed">You&#39;ll be redirected to Razorpay&#39;s secure checkout. Supports Credit/Debit Cards, Net Banking, UPI, and wallets.</p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4 pt-4 border-t border-edge">
                    {["VISA", "MC", "AMEX", "RuPay"].map((b) => (
                      <span key={b} className="px-2.5 py-1 rounded bg-card border border-edge text-[10px] font-bold text-muted tracking-wider">{b}</span>
                    ))}
                  </div>
                </div>
              )}

              {paymentMethod === "upi" && (
                <div className="animate-fade-in space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {upiApps.map((a) => (
                      <button key={a.id} onClick={() => { setUpiApp(a.id); setUpiId(""); }} className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${upiApp === a.id ? "border-accent bg-accent/5" : "border-edge hover:border-accent/30 bg-elevated"}`}>
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: a.color }}>{a.icon}</div>
                        <span className="text-xs font-medium">{a.name}</span>
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-edge" /><span className="text-xs text-muted">or enter UPI ID</span><div className="flex-1 h-px bg-edge" />
                  </div>
                  <input value={upiId} onChange={(e) => { setUpiId(e.target.value); setUpiApp(""); }} placeholder="username@paytm / username@upi" className={inputCls} />
                  <div className="flex items-start gap-3 rounded-xl bg-elevated border border-edge p-4">
                    <Lock size={16} className="text-accent mt-0.5" />
                    <p className="text-xs text-muted leading-relaxed">A payment request will be sent to your UPI app. Approve within 5 minutes.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-card border border-edge p-6 sticky top-28">
              <h2 className="text-lg font-bold mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                {items.map((it) => (
                  <div key={`${it.product.id}-${it.selectedColor}`} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg flex-shrink-0" style={{ background: it.product.gradient }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{it.product.name}</p>
                      <p className="text-xs text-muted">Qty: {it.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold">${(it.product.price * it.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3 text-sm border-t border-edge pt-4">
                <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{shipping === 0 ? <span className="text-green-400">Free</span> : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span className="text-muted">Tax</span><span>${tax.toFixed(2)}</span></div>
                <div className="border-t border-edge pt-3 flex justify-between text-base"><span className="font-bold">Total</span><span className="font-bold text-accent">${total.toFixed(2)}</span></div>
              </div>
              <button onClick={pay} disabled={processing || !valid} className={`w-full mt-6 py-4 rounded-full font-semibold tracking-wider uppercase text-sm flex items-center justify-center gap-2 transition-all ${processing || !valid ? "bg-edge text-muted cursor-not-allowed" : "bg-accent hover:bg-accent-hover text-black"}`}>
                {processing ? <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />Processing...</> : <><Lock size={16} />Pay ${total.toFixed(2)}</>}
              </button>
              <div className="flex items-center justify-center gap-2 mt-4">
                <Shield size={14} className="text-muted" />
                <p className="text-xs text-muted">Secured by {paymentMethod === "razorpay" ? "Razorpay" : "UPI"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
