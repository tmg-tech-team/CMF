"use client";

import React, { useState } from "react";
import Link from "next/link";
import { sendWithEmailJS, type EmailJSPayload } from "@/lib/emailjs";
import Dropdown, { fieldClass } from "@/components/ui/Dropdown";
import { buttonClass } from "@/components/ui/brand";

interface EnquiryFormProps {
  idPrefix: string;
  formType: EmailJSPayload["form_type"];
  categoryLabel: string;
  categories: string[];
  category: string;
  onCategoryChange: (value: string) => void;
  messageLabel: string;
  submitLabel: string;
  successText: string;
  showOrganisation?: boolean;
  showSkills?: boolean;
}

const empty = { name: "", email: "", phone: "", organisation: "", skills: "", message: "" };
const labelClass = "mb-2 block font-bold";

export default function EnquiryForm(props: EnquiryFormProps) {
  const { idPrefix, formType, category, showOrganisation, showSkills } = props;
  const [form, setForm] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendWithEmailJS({
        form_type: formType,
        from_name: form.name,
        from_email: form.email,
        phone: form.phone,
        organisation: form.organisation,
        category,
        subject: `CMF ${formType}: ${category} — ${form.organisation || form.name}`,
        message: form.skills ? `Skills / availability: ${form.skills}\n\n${form.message}` : form.message,
      });
      setStatus("success");
      setForm(empty);
      setConsent(false);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const field = (
    key: keyof typeof empty,
    label: string,
    options: { type?: string; required?: boolean; autoComplete?: string } = {}
  ) => (
    <div>
      <label htmlFor={`${idPrefix}-${key}`} className={labelClass}>
        {label}
        {!options.required && <span className="font-normal"> (optional)</span>}
      </label>
      <input
        id={`${idPrefix}-${key}`}
        type={options.type ?? "text"}
        required={options.required}
        autoComplete={options.autoComplete}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className={fieldClass}
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {showOrganisation && field("organisation", "Organisation", { required: true, autoComplete: "organization" })}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Full name", { required: true, autoComplete: "name" })}
        {field("email", "Email address", { type: "email", required: true, autoComplete: "email" })}
      </div>
      {field("phone", "Phone number", { type: "tel", autoComplete: "tel" })}
      <div>
        <label htmlFor={`${idPrefix}-category`} className={labelClass}>
          {props.categoryLabel}
        </label>
        <Dropdown
          id={`${idPrefix}-category`}
          value={category}
          onChange={props.onCategoryChange}
          options={props.categories}
        />
      </div>
      {showSkills && field("skills", "Skills and availability")}
      <div>
        <label htmlFor={`${idPrefix}-message`} className={labelClass}>
          {props.messageLabel}
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-describedby={`${idPrefix}-message-help`}
          className={fieldClass}
        />
        <p id={`${idPrefix}-message-help`} className="mt-2 text-sm">
          Please do not include private medical details. We cannot give medical advice through this form.
        </p>
      </div>
      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 size-5 shrink-0 accent-indigo"
        />
        <span>
          I agree that the foundation may use these details to respond to me, as described in the{" "}
          <Link href="/policies/privacy" className="font-bold underline">
            privacy policy
          </Link>
          .
        </span>
      </label>
      <button type="submit" disabled={status === "sending"} className={buttonClass()}>
        {status === "sending" ? "Sending..." : props.submitLabel}
      </button>
      <p role="status" className="font-bold">
        {status === "success" && props.successText}
        {status === "error" && error}
      </p>
    </form>
  );
}
