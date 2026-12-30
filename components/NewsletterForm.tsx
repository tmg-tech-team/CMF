"use client";

import React, { useState } from "react";
import Link from "next/link";
import { sendWithEmailJS } from "@/lib/emailjs";
import { buttonClass } from "@/components/ui/brand";
import { fieldClass } from "@/components/ui/Dropdown";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendWithEmailJS({
        form_type: "Mailing List",
        from_name: "Mailing List Subscriber",
        from_email: email.trim(),
        subject: "CMF Mailing List Sign-up",
        message: `Please add ${email.trim()} to the Chinelo Mbadugha Foundation mailing list.`,
      });
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not subscribe right now.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label htmlFor="newsletter-email" className="block font-semibold text-white">
        Newsletter
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className={fieldClass}
      />
      <button type="submit" disabled={status === "sending"} className={buttonClass()}>
        {status === "sending" ? "Sending..." : "Subscribe"}
      </button>
      <p className="text-sm text-line">
        We use your email to send foundation news. See our{" "}
        <Link href="/policies/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>
      <p role="status" className="text-sm">
        {status === "success" && "Thank you. We have received your request to join."}
        {status === "error" && error}
      </p>
    </form>
  );
}
