import { NextResponse } from "next/server";

interface PaystackVerifyResponse {
  status: boolean;
  message: string;
  data?: {
    status: string;
    reference: string;
    amount: number;
    currency: string;
    paid_at?: string;
    customer?: {
      email?: string;
    };
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { reference?: unknown };
    const reference = typeof body.reference === "string" ? body.reference.trim() : "";

    if (!reference || !/^[a-zA-Z0-9_.-]+$/.test(reference)) {
      return NextResponse.json(
        { verified: false, message: "Invalid payment reference." },
        { status: 400 }
      );
    }

    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    if (!secretKey) {
      return NextResponse.json(
        { verified: false, message: "Paystack secret key is not configured on the server." },
        { status: 500 }
      );
    }

    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
        cache: "no-store",
      }
    );

    const result = (await verifyRes.json()) as PaystackVerifyResponse;

    if (!verifyRes.ok || !result.status || result.data?.status !== "success") {
      return NextResponse.json(
        {
          verified: false,
          message: result.message || "Unable to verify this payment.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      verified: true,
      reference: result.data.reference,
      amount: result.data.amount / 100,
      currency: result.data.currency,
      paidAt: result.data.paid_at ?? null,
    });
  } catch {
    return NextResponse.json(
      { verified: false, message: "Payment verification failed. Please contact support." },
      { status: 500 }
    );
  }
}
