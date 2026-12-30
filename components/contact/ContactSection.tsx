"use client";

import React, { useState } from "react";
import Link from "next/link";
import { sendWithEmailJS } from "@/lib/emailjs";
import Dropdown from "@/components/ui/Dropdown";

const topics = [
  "General Enquiry",
  "Request a Community Outreach",
  "Support & Donations",
  "Media & Press",
  "Other",
];

const faqs = [
  {
    q: "How can I request a community health outreach in my area?",
    a: "Use the contact form and select 'Request a Community Outreach'. Share your community name, approximate population, and the key health needs you have noticed so our nursing team can assess and plan.",
  },
  {
    q: "Do I have to be a nurse or doctor to volunteer?",
    a: "Not at all. While our clinical screenings are nurse-led, every outreach relies on non-clinical volunteers for logistics, registration, crowd coordination, and community mobilisation.",
  },
  {
    q: "How are donations and pledges used?",
    a: "Every gift goes directly toward health screening supplies, maternal and child care packs, hygiene kits, and family relief support during our community outreaches.",
  },
  {
    q: "How soon will someone reply to my message?",
    a: "Our team reviews all enquiries regularly and aims to respond within 24 to 48 hours.",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    phone: "",
    category: topics[0],
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [newsletterError, setNewsletterError] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@thechinelombadughafoundation.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      await sendWithEmailJS({
        form_type: "Contact",
        from_name: form.from_name,
        from_email: form.from_email,
        phone: form.phone,
        category: form.category,
        subject: `CMF Contact: ${form.category} — ${form.from_name}`,
        message: form.message,
      });
      setStatus("success");
      setForm({
        from_name: "",
        from_email: "",
        phone: "",
        category: topics[0],
        message: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus("sending");
    setNewsletterError("");

    try {
      await sendWithEmailJS({
        form_type: "Mailing List",
        from_name: "Mailing List Subscriber",
        from_email: newsletterEmail.trim(),
        subject: "CMF Mailing List Sign-up",
        category: "Mailing List",
        message: `Please add ${newsletterEmail.trim()} to the Chinelo Mbadugha Foundation mailing list.`,
      });
      setNewsletterStatus("success");
      setNewsletterEmail("");
    } catch (err) {
      setNewsletterStatus("error");
      setNewsletterError(
        err instanceof Error ? err.message : "Could not subscribe right now."
      );
    }
  };

  return (
    <section className="w-full bg-[#FBFBFE] pt-32 pb-10 md:pb-20 sm:pt-36 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split: Info Left + Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span
                className="text-[#5D64BA] text-xs font-bold uppercase tracking-[0.25em] block mb-3"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Contact Us
              </span>
              <h1
                className="text-4xl sm:text-5xl font-bold text-[#1A1D36] leading-tight"
                style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
              >
                Let&apos;s{" "}
                <span className="italic font-normal text-[#5D64BA]">talk.</span>
              </h1>
              <p
                className="mt-4 text-base text-slate-600 leading-relaxed"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Whether you have a question about our outreaches, want to request
                a community visit, or simply want to connect with our team, we
                would love to hear from you.
              </p>
            </div>

            {/* Direct Email Card */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-4">
              <div>
                <span
                  className="text-[11px] font-bold uppercase tracking-widest text-[#5D64BA] block mb-1"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  Direct Email
                </span>
                <a
                  href="mailto:hello@thechinelombadughafoundation.com"
                  className="text-sm sm:text-base font-semibold text-[#1A1D36] hover:text-[#5D64BA] transition-colors break-all"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  hello@thechinelombadughafoundation.com
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-slate-200 text-[#1A1D36] hover:border-[#5D64BA] hover:text-[#5D64BA] transition-colors cursor-pointer"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  {copied ? "Email copied ✓" : "Copy email address"}
                </button>
                <span
                  className="text-xs text-slate-500"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  Replies within 24&ndash;48 hours
                </span>
              </div>
            </div>

            {/* Quick Routing Links */}
            <div className="p-6 rounded-2xl bg-[#EEF0FA]/70 border border-[#5D64BA]/15 space-y-3">
              <p
                className="text-sm font-semibold text-[#1A1D36]"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Looking for something specific?
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <Link
                  href="/get-involved"
                  className="text-[#5D64BA] hover:underline font-medium inline-flex items-center gap-1.5"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  <span>Volunteer or pledge your support</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/partnership"
                  className="text-[#5D64BA] hover:underline font-medium inline-flex items-center gap-1.5"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  <span>Explore organisational partnerships</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

           
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-10">
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#1A1D36] mb-2"
                style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
              >
                Send us a message
              </h2>
              <p
                className="text-sm text-slate-500 mb-8"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Fill out the form below and our team will get back to you.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.from_name}
                      onChange={(e) => setForm({ ...form, from_name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200  text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA] focus:ring-0 focus:ring-[#5D64BA]/15"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.from_email}
                      onChange={(e) => setForm({ ...form, from_email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA] focus:ring-0 focus:ring-[#5D64BA]/15"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+234 ..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA] focus:ring-0 focus:ring-[#5D64BA]/15"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      Topic *
                    </label>
                    <Dropdown
                      id="contact-topic"
                      value={form.category}
                      onChange={(val) => setForm({ ...form, category: val })}
                      options={topics}
                      fontStyle={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2"
                    style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help or collaborate with you?"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA] focus:ring-0 focus:ring-[#5D64BA]/15 resize-y"
                    style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                  />
                </div>

                {status === "success" && (
                  <div className="p-4 rounded-xl bg-[#EEF0FA] border border-[#5D64BA]/30 text-[#5D64BA] text-sm font-medium">
                    Thank you for reaching out! Your message has been sent and our
                    team will respond soon.
                  </div>
                )}

                {status === "error" && (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#5D64BA] hover:bg-[#4E54A4] disabled:opacity-60 text-white text-sm font-semibold transition-all shadow-sm cursor-pointer"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  <span>{status === "sending" ? "Sending message..." : "Send message"}</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom FAQ Strip */}
        <div className="md:mt-20 md:pt-16 mt-10 pt-8 border-t border-slate-200/80">
          <div className="max-w-2xl mb-10">
            <span
              className="text-[#5D64BA] text-xs font-bold uppercase tracking-[0.25em] block mb-2"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Common Questions
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#1A1D36]"
              style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
            >
              Helpful things to know.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="p-6 rounded-2xl bg-white border border-slate-200/80"
              >
                <h3
                  className="text-lg font-bold text-[#1A1D36] mb-2"
                  style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
                >
                  {item.q}
                </h3>
                <p
                  className="text-sm text-slate-600 leading-relaxed"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
