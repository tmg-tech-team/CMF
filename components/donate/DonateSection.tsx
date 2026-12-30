"use client";

import React, { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import Dropdown from "@/components/ui/Dropdown";
import { sendWithEmailJS } from "@/lib/emailjs";

interface PaystackHandler {
  openIframe: () => void;
}

interface PaystackSetupOptions {
  key: string;
  email: string;
  amount: number;
  currency: string;
  ref: string;
  metadata?: {
    custom_fields: Array<{
      display_name: string;
      variable_name: string;
      value: string;
    }>;
  };
  callback: (response: { reference: string }) => void;
  onClose: () => void;
}

declare global {
  interface Window {
    PaystackPop?: {
      setup: (options: PaystackSetupOptions) => PaystackHandler;
    };
  }
}

const donationPurposes = [
  "Where Needed Most",
  "Community Health Screenings",
  "Maternal & Child Care",
  "Health Education & Awareness",
  "Family Relief Support",
];

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]";
const labelClass =
  "block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2";
const bodyFont = { fontFamily: '"Manrope", ui-sans-serif, sans-serif' };
const headingFont = { fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' };

function ensurePaystackScript(): Promise<void> {
  if (typeof window !== "undefined" && window.PaystackPop) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://js.paystack.co/v1/inline.js"]'
    );
    if (existing) {
      if (window.PaystackPop) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Could not load Paystack checkout.")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () =>
      reject(new Error("Could not load Paystack checkout. Check your connection."));
    document.body.appendChild(script);
  });
}

export default function DonateSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
    purpose: donationPurposes[0],
  });
  const [status, setStatus] = useState<
    "idle" | "processing" | "verifying" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [receipt, setReceipt] = useState<{
    reference: string;
    amount: number;
    currency: string;
  } | null>(null);

  const verifyPayment = async (
    reference: string,
    fallbackAmount: number,
    donor: { name: string; email: string; phone: string; purpose: string }
  ) => {
    setStatus("verifying");
    setErrorMsg("");
    try {
      const res = await fetch("/api/paystack/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference }),
      });
      const data = (await res.json()) as {
        verified?: boolean;
        amount?: number;
        currency?: string;
        reference?: string;
        message?: string;
      };

      if (!res.ok || !data.verified) {
        throw new Error(data.message || "Payment verification failed.");
      }

      const verifiedReference = data.reference || reference;
      const verifiedAmount = data.amount ?? fallbackAmount;
      const verifiedCurrency = data.currency || "NGN";

      // Show confirmation immediately once Paystack verifies payment
      setReceipt({
        reference: verifiedReference,
        amount: verifiedAmount,
        currency: verifiedCurrency,
      });
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        amount: "",
        purpose: donationPurposes[0],
      });

      // Notify CMF inbox in the background without delaying the donor's UI
      void sendWithEmailJS({
        form_type: "Donation",
        from_name: donor.name,
        from_email: donor.email,
        phone: donor.phone,
        organisation: "Paystack Verified Payment",
        category: donor.purpose,
        subject: `New Donation: ${verifiedCurrency} ${verifiedAmount.toLocaleString()} — ${donor.name}`,
        message: `A verified online donation has been received via Paystack.\n\nAmount: ${verifiedCurrency} ${verifiedAmount.toLocaleString()}\nReference: ${verifiedReference}\nPurpose: ${donor.purpose}`,
      }).catch(() => {
        // Keep donation confirmation successful even if email notification fails
      });
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Payment completed, but verification failed. Please contact us with your reference."
      );
    }
  };

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setReceipt(null);

    const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;
    if (!publicKey) {
      setStatus("error");
      setErrorMsg("Paystack public key is not configured yet.");
      return;
    }

    const numericAmount = Number(form.amount.replace(/,/g, "").trim());
    if (!Number.isFinite(numericAmount) || numericAmount < 100) {
      setStatus("error");
      setErrorMsg("Please enter a valid donation amount of at least ₦100.");
      return;
    }

    setStatus("processing");

    try {
      await ensurePaystackScript();
      if (!window.PaystackPop) {
        throw new Error("Paystack checkout could not be initialised.");
      }

      const reference = `CMF_${Date.now()}_${Math.random()
        .toString(36)
        .slice(2, 7)
        .toUpperCase()}`;

      const donorSnapshot = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        purpose: form.purpose,
      };

      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: donorSnapshot.email,
        amount: Math.round(numericAmount * 100),
        currency: "NGN",
        ref: reference,
        metadata: {
          custom_fields: [
            {
              display_name: "Donor Name",
              variable_name: "donor_name",
              value: donorSnapshot.name,
            },
            {
              display_name: "Phone Number",
              variable_name: "phone",
              value: donorSnapshot.phone || "Not provided",
            },
            {
              display_name: "Donation Purpose",
              variable_name: "purpose",
              value: donorSnapshot.purpose,
            },
          ],
        },
        callback: (response) => {
          void verifyPayment(response.reference, numericAmount, donorSnapshot);
        },
        onClose: () => {
          setStatus((current) => (current === "processing" ? "idle" : current));
        },
      });

      handler.openIframe();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Could not open Paystack checkout."
      );
    }
  };

  return (
    <section className="w-full bg-[#FBFBFE] pt-32 pb-10 md:pb-20 sm:pt-36 sm:pb-16">
      <Script
        src="https://js.paystack.co/v1/inline.js"
        strategy="afterInteractive"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Concise heading + minimal info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span
                className="text-[#5D64BA] text-xs font-bold uppercase tracking-[0.25em] block mb-3"
                style={bodyFont}
              >
                Donate
              </span>
              <h1
                className="text-4xl sm:text-5xl font-bold text-[#1A1D36] leading-tight"
                style={headingFont}
              >
                Support{" "}
                <span className="italic font-normal text-[#5D64BA]">
                  compassionate care.
                </span>
              </h1>
              <p
                className="mt-4 text-sm text-slate-600 leading-relaxed"
                style={bodyFont}
              >
                Enter any amount you wish to give. Donations are processed
                securely through Paystack via card, bank transfer, or USSD.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-2">
              <p
                className="text-xs font-bold uppercase tracking-wider text-[#5D64BA]"
                style={bodyFont}
              >
                Other ways to support
              </p>
              <div className="flex flex-col gap-2 text-sm" style={bodyFont}>
                <Link
                  href="/partnership"
                  className="text-[#1A1D36] hover:text-[#5D64BA] font-medium transition-colors"
                >
                  Corporate or institutional sponsorship &rarr;
                </Link>
                <Link
                  href="/get-involved"
                  className="text-[#1A1D36] hover:text-[#5D64BA] font-medium transition-colors"
                >
                  Volunteer your time or clinical skills &rarr;
                </Link>
              </div>
            </div>

            <p className="text-xs text-slate-500" style={bodyFont}>
              Questions about giving?{" "}
              <a
                href="mailto:hello@thechinelombadughafoundation.com"
                className="text-[#5D64BA] font-semibold hover:underline break-all"
              >
                hello@thechinelombadughafoundation.com
              </a>
            </p>
          </div>

          {/* Right: Donation Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-10">
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#1A1D36] mb-2"
                style={headingFont}
              >
                Make a donation
              </h2>
              <p className="text-sm text-slate-500 mb-7" style={bodyFont}>
                Fill in your details and amount below to continue to Paystack.
              </p>

              <form onSubmit={handleDonate} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="donate-name"
                      className={labelClass}
                      style={bodyFont}
                    >
                      Full Name *
                    </label>
                    <input
                      id="donate-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Your full name"
                      className={inputClass}
                      style={bodyFont}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="donate-email"
                      className={labelClass}
                      style={bodyFont}
                    >
                      Email Address *
                    </label>
                    <input
                      id="donate-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className={inputClass}
                      style={bodyFont}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="donate-amount"
                      className={labelClass}
                      style={bodyFont}
                    >
                      Amount (NGN) *
                    </label>
                    <input
                      id="donate-amount"
                      type="number"
                      min={100}
                      step="any"
                      required
                      value={form.amount}
                      onChange={(e) =>
                        setForm({ ...form, amount: e.target.value })
                      }
                      placeholder="Enter amount e.g. 5000"
                      className={inputClass}
                      style={bodyFont}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="donate-phone"
                      className={labelClass}
                      style={bodyFont}
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="donate-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+234 ..."
                      className={inputClass}
                      style={bodyFont}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="donate-purpose"
                    className={labelClass}
                    style={bodyFont}
                  >
                    Direct Your Gift
                  </label>
                  <Dropdown
                    id="donate-purpose"
                    value={form.purpose}
                    onChange={(val) => setForm({ ...form, purpose: val })}
                    options={donationPurposes}
                    fontStyle={bodyFont}
                  />
                </div>

                {status === "success" && receipt && (
                  <div
                    className="p-4 rounded-xl bg-[#EEF0FA] border border-[#5D64BA]/30 text-[#5D64BA] text-sm font-medium space-y-1"
                    style={bodyFont}
                  >
                    <p>
                      Thank you for your generous gift of{" "}
                      {receipt.currency}{" "}
                      {receipt.amount.toLocaleString()}!
                    </p>
                    <p className="text-xs opacity-90">
                      Payment Reference: {receipt.reference}
                    </p>
                  </div>
                )}

                {status === "error" && (
                  <div
                    className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm"
                    style={bodyFont}
                  >
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "processing" || status === "verifying"}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#5D64BA] hover:bg-[#4E54A4] disabled:opacity-60 text-white text-sm font-semibold transition-all shadow-sm cursor-pointer"
                  style={bodyFont}
                >
                  <span>
                    {status === "processing"
                      ? "Opening Paystack..."
                      : status === "verifying"
                      ? "Verifying payment..."
                      : "Donate with Paystack"}
                  </span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
