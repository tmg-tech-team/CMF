"use client";

import { useState } from "react";
import { Card } from "@/components/ui/brand";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { CONTACT_EMAIL } from "@/lib/site";

const routes = [
  "General",
  "Programmes",
  "Partnerships",
  "Donations and sponsorship",
  "Volunteering",
  "Media",
  "Health resources",
];

export default function ContactSection() {
  const [route, setRoute] = useState(routes[0]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <h2 className="text-4xl lg:text-5xl">What is your enquiry about?</h2>
        <p className="mt-3 leading-relaxed">Choose a topic so your message reaches the right person.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {routes.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={route === r}
              onClick={() => setRoute(r)}
              className={`min-h-11 cursor-pointer rounded-full px-5 font-semibold ${
                route === r ? "bg-indigo text-white" : "border border-line bg-white text-ink hover:border-indigo"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <h2 className="mt-10 text-2xl font-semibold">Prefer email?</h2>
        <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 inline-block font-bold break-all text-indigo-deep underline">
          {CONTACT_EMAIL}
        </a>
      </div>
      <Card>
        <h2 className="mb-6 text-3xl font-semibold">Send us a message</h2>
        <EnquiryForm
          idPrefix="contact"
          formType="Contact"
          categoryLabel="Topic"
          categories={routes}
          category={route}
          onCategoryChange={setRoute}
          messageLabel="Message"
          submitLabel="Send message"
          successText="Thank you. We have received your message."
        />
      </Card>
    </div>
  );
}
