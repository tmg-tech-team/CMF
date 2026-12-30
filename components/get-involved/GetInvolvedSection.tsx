"use client";

import React, { useState } from "react";
import { sendWithEmailJS } from "@/lib/emailjs";
import Dropdown from "@/components/ui/Dropdown";

const involvementOptions = [
  "Give / Pledge Support",
  "Clinical Volunteer (Nurse, Doctor, Pharmacist, etc.)",
  "Community Volunteer (Logistics, Admin, Media)",
  "Spread Awareness / Advocacy",
];

export default function GetInvolvedSection() {
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    phone: "",
    category: involvementOptions[0],
    roleOrSkill: "",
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
        form_type: "Get Involved",
        from_name: form.from_name,
        from_email: form.from_email,
        phone: form.phone,
        category: form.category,
        subject: `CMF Get Involved: ${form.category} — ${form.from_name}`,
        message: `Track: ${form.category}\nProfession / Availability: ${form.roleOrSkill || "Not specified"}\n\n${form.message}`,
      });
      setStatus("success");
      setForm({ from_name: "", from_email: "", phone: "", category: involvementOptions[0], roleOrSkill: "", message: "" });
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

          {/* Left: Short heading + how-to-help chips */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span
                className="text-[#5D64BA] text-xs font-bold uppercase tracking-[0.25em] block mb-3"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Get Involved
              </span>
              <h1
                className="text-4xl sm:text-5xl font-bold text-[#1A1D36] leading-tight"
                style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
              >
                Be part of the{" "}
                <span className="italic font-normal text-[#5D64BA]">first chapter.</span>
              </h1>
              <p
                className="mt-4 text-sm text-slate-600 leading-relaxed"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Choose how you&apos;d like to stand with us and fill in the form.
                Our coordinator will reach out with next steps.
              </p>
            </div>

            {/* Ways to help — compact list */}
            <div className="space-y-3">
              {[
                { label: "Give & Pledge Support", sub: "Fund screenings, care packs and family relief" },
                { label: "Clinical Volunteer", sub: "Nurses, doctors, pharmacists, lab techs" },
                { label: "Community Volunteer", sub: "Logistics, registration, media, mobilisation" },
                { label: "Spread Awareness", sub: "Share campaigns and health education content" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200/80"
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#5D64BA] shrink-0" />
                  <div>
                    <p
                      className="text-sm font-semibold text-[#1A1D36]"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-xs text-slate-500 mt-0.5"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct email fallback */}
            <div className="p-4 rounded-xl bg-[#EEF0FA]/70 border border-[#5D64BA]/15">
              <p
                className="text-xs text-[#1A1D36] leading-relaxed"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                <span className="font-semibold">Prefer email?</span>{" "}
                <a
                  href="mailto:hello@thechinelombadughafoundation.com"
                  className="text-[#5D64BA] font-semibold hover:underline break-all"
                >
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
                Tell us how you&apos;d like to help
              </h2>
              <p
                className="text-sm text-slate-500 mb-7"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Fill out the form below and we will get back to you shortly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="inv-name" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Full Name *</label>
                    <input id="inv-name" type="text" required value={form.from_name} onChange={(e) => setForm({ ...form, from_name: e.target.value })} placeholder="Your full name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                  </div>
                  <div>
                    <label htmlFor="inv-email" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Email Address *</label>
                    <input id="inv-email" type="email" required value={form.from_email} onChange={(e) => setForm({ ...form, from_email: e.target.value })} placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="inv-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Phone / WhatsApp *</label>
                    <input id="inv-phone" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+234 ..." className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                  </div>
                  <div>
                    <label htmlFor="inv-track" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>How would you like to help? *</label>
                    <Dropdown
                      id="inv-track"
                      value={form.category}
                      onChange={(val) => setForm({ ...form, category: val })}
                      options={involvementOptions}
                      fontStyle={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inv-role" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Profession / Skills / Pledge Type (Optional)</label>
                  <input id="inv-role" type="text" value={form.roleOrSkill} onChange={(e) => setForm({ ...form, roleOrSkill: e.target.value })} placeholder="e.g. Registered Nurse, Monthly Pledge, Logistics" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA]" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                </div>

                <div>
                  <label htmlFor="inv-message" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1D36] mb-2" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}>Message / Availability *</label>
                  <textarea id="inv-message" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Share your location, availability, or how you'd like to support..." className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA] resize-y" style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }} />
                </div>

                {status === "success" && (
                  <div className="p-4 rounded-xl bg-[#EEF0FA] border border-[#5D64BA]/30 text-[#5D64BA] text-sm font-medium">
                    Thank you for stepping forward! We have received your submission and will reach out shortly.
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
                  <span>{status === "sending" ? "Submitting..." : "Submit interest"}</span>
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
