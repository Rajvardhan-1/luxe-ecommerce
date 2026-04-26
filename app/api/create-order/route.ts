import { NextResponse } from "next/server";

// In production, use the real Razorpay SDK:
// import Razorpay from "razorpay";
// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID!,
//   key_secret: process.env.RAZORPAY_KEY_SECRET!,
// });

export async function POST(request: Request) {
  try {
    const { amount, currency = "INR" } = await request.json();

    // -------------------------------------------------------
    // DEMO MODE: generating a mock order.
    // In production, replace this block with a real Razorpay
    // order creation call:
    //
    // const order = await razorpay.orders.create({
    //   amount: amount * 100, // Razorpay uses paise
    //   currency,
    //   receipt: `receipt_${Date.now()}`,
    // });
    // -------------------------------------------------------

    const mockOrder = {
      id: `order_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      amount: amount * 100, // paise
      currency,
      receipt: `receipt_${Date.now()}`,
      status: "created",
    };

    return NextResponse.json(mockOrder, { status: 200 });
  } catch (error) {
    console.error("Order creation failed:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
