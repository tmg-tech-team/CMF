"use client";

import React, { useState } from "react";
import { sendWithEmailJS } from "@/lib/emailjs";
import Dropdown from "@/components/ui/Dropdown";

const partnershipTypes = [
  "Outreach Sponsorship",
  "Medical & Supply Donation",
  "Hospital / Clinical Referral Partner",
  "Community / Venue Host",
  "Corporate CSR / Institutional Grant",
];

export default function PartnershipSection() {
  const [form, setForm] = useState({
    organisation: "",
    from_name: "",
    from_email: "",
    phone: "",
    category: partnershipTypes[0],
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      await sendWithEmailJS({
        form_type: "Partnership",
        from_name: form.from_name,
        from_email: form.from_email,
        phone: form.phone,
        organisation: form.organisation,
        category: form.category,
        subject: `CMF Partnership: ${form.organisation} (${form.category})`,
        message: `Organisation: ${form.organisation}\nPartnership Type: ${form.category}\n\n${form.message}`,
      });
      setStatus("success");
      setForm({ organisation: "", from_name: "", from_email: "", phone: "", category: partnershipTypes[0], message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section className="w-full bg-[#FBFBFE] pt-32 pb-10 md:pb-20 sm:pt-36 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── TOP: Heading left + Form right ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start md:mb-16">

          {/* Left: Short heading + partnership types */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span
                className="text-[#5D64BA] text-xs font-bold uppercase tracking-[0.25em] block mb-3"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Partnerships
              </span>
              <h1
                className="text-4xl sm:text-5xl font-bold text-[#1A1D36] leading-tight"
                style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
              >
                Multiply our reach{" "}
                <span className="italic font-normal text-[#5D64BA]">together.</span>
              </h1>
              <p
                className="mt-4 text-sm text-slate-600 leading-relaxed"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                We collaborate with hospitals, pharmacies, corporate organisations,
                NGOs, and community leaders to extend nurse-led care to more families.
              </p>
            </div>

            {/* Partnership types — compact list */}
            <div className="space-y-3">
              {[
                { label: "Outreach Sponsorship", sub: "Fund a screening day or Self-Healthcare Week event" },
                { label: "Medical & Supply Donation", sub: "BP monitors, glucose kits, maternal packs" },
                { label: "Clinical Referral Partner", sub: "Hospitals & clinics for follow-up care" },
                { label: "Community / Venue Host", sub: "Open your hall, school or centre for outreach" },
                { label: "Corporate CSR / Grant", sub: "Institutional funding and programme partnerships" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200/80"
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#5D64BA] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#1A1D36]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct email fallback */}
            <div className="p-4 rounded-xl bg-[#EEF0FA]/70 border border-[#5D64BA]/15">
              <p className="text-xs text-[#1A1D36] leading-relaxed" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>
                <span className="font-semibold">Partnerships Desk:</span>{" "}
                <a href="mailto:hello@thechinelombadughafoundation.com" className="text-[#5D64BA] font-semibold hover:underline break-all">
                  hello@thechinelombadughafoundation.com
                </a>
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-10">
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#1A1D36] mb-2"
                style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
              >
                Propose a partnership
              </h2>
              <p
                className="text-sm text-slate-500 mb-7"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Share your details and how you envision collaborating. Our team will respond to schedule a conversation.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="part-org" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Organisation Name *</label>
                    <input id="part-org" type="text" required value={form.organisation} onChange={(e) => setForm({ ...form, organisation: e.target.value })} placeholder="Hospital, Company or NGO" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                  </div>
                  <div>
                    <label htmlFor="part-name" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Contact Person *</label>
                    <input id="part-name" type="text" required value={form.from_name} onChange={(e) => setForm({ ...form, from_name: e.target.value })} placeholder="Full name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="part-email" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Work Email *</label>
                    <input id="part-email" type="email" required value={form.from_email} onChange={(e) => setForm({ ...form, from_email: e.target.value })} placeholder="name@organisation.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                  </div>
                  <div>
                    <label htmlFor="part-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Phone Number *</label>
                    <input id="part-phone" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+234 ..." className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                  </div>
                </div>

                <div>
                  <label htmlFor="part-type" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Partnership Type *</label>
                  <Dropdown
                    id="part-type"
                    value={form.category}
                    onChange={(val) => setForm({ ...form, category: val })}
                    options={partnershipTypes}
                    fontStyle={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                  />
                </div>

                <div>
                  <label htmlFor="part-message" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Partnership Proposal / Message *</label>
                  <textarea id="part-message" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your organisation and how we can collaborate..." className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA] resize-y" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                </div>

                {status === "success" && (
                  <div className="p-4 rounded-xl bg-[#EEF0FA] border border-[#5D64BA]/30 text-[#5D64BA] text-sm font-medium">
                    Thank you! Your partnership enquiry has been sent. Our team will reach out to schedule a conversation.
                  </div>
                )}
                {status === "error" && (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">{errorMsg}</div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#5D64BA] hover:bg-[#4E54A4] disabled:opacity-60 text-white text-sm font-semibold transition-all shadow-sm cursor-pointer"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  <span>{status === "sending" ? "Sending proposal..." : "Submit partnership enquiry"}</span>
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
