"use client";

import React, { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import Dropdown, { fieldClass } from "@/components/ui/Dropdown";
import { Card, buttonClass } from "@/components/ui/brand";
import { CONTACT_EMAIL } from "@/lib/site";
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
  "Health Education",
  "Preventive Outreach",
  "Screening Partnerships",
  "Community Programmes",
];

const labelClass = "mb-2 block font-bold";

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
      setErrorMsg(`Online donations are not available right now. Please email ${CONTACT_EMAIL}.`);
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

  const field = (
    key: "name" | "email" | "phone" | "amount",
    label: string,
    inputProps: React.InputHTMLAttributes<HTMLInputElement>
  ) => (
    <div>
      <label htmlFor={`donate-${key}`} className={labelClass}>
        {label}
      </label>
      <input
        id={`donate-${key}`}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className={fieldClass}
        {...inputProps}
      />
    </div>
  );

  const busy = status === "processing" || status === "verifying";

  return (
    <Card>
      <Script src="https://js.paystack.co/v1/inline.js" strategy="afterInteractive" />
      <h2 className="text-3xl font-semibold">Make a donation</h2>
      <p className="mt-2 mb-6">You will complete your payment with Paystack.</p>

      <form onSubmit={handleDonate} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {field("name", "Full name", { type: "text", required: true, autoComplete: "name" })}
          {field("email", "Email address", { type: "email", required: true, autoComplete: "email" })}
          {field("amount", "Amount in naira (₦)", { type: "number", min: 100, step: "any", required: true })}
          {field("phone", "Phone number (optional)", { type: "tel", autoComplete: "tel" })}
        </div>
        <div>
          <label htmlFor="donate-purpose" className={labelClass}>
            Preferred area
          </label>
          <Dropdown
            id="donate-purpose"
            value={form.purpose}
            onChange={(val) => setForm({ ...form, purpose: val })}
            options={donationPurposes}
          />
        </div>

        <p>
          By donating, you accept our{" "}
          <Link href="/policies/donations" className="font-bold underline">
            donations policy
          </Link>{" "}
          and{" "}
          <Link href="/policies/privacy" className="font-bold underline">
            privacy policy
          </Link>
          .
        </p>

        <button type="submit" disabled={busy} className={buttonClass()}>
          {status === "processing"
            ? "Opening Paystack..."
            : status === "verifying"
              ? "Checking your payment..."
              : "Donate with Paystack"}
        </button>

        <div role="status">
          {status === "success" && receipt && (
            <p className="rounded-xl bg-lavender p-4">
              <strong>
                Thank you for your gift of {receipt.currency} {receipt.amount.toLocaleString()}.
              </strong>
              <br />
              Payment reference: {receipt.reference}
            </p>
          )}
          {status === "error" && <p className="font-bold">{errorMsg}</p>}
        </div>
      </form>
    </Card>
  );
}
