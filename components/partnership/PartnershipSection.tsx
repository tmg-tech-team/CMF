"use client";

import { useState } from "react";
import { Card } from "@/components/ui/brand";
import EnquiryForm from "@/components/ui/EnquiryForm";

const partnershipTypes = [
  "Clinical expertise",
  "Programme sponsorship",
  "Community mobilisation",
  "Technical support",
  "Institutional collaboration",
  "Other",
];

export default function PartnershipSection() {
  const [type, setType] = useState(partnershipTypes[0]);

  return (
    <Card className="mx-auto max-w-3xl">
      <h2 className="mb-6 text-3xl font-semibold">Explore a partnership</h2>
      <EnquiryForm
        idPrefix="partner"
        formType="Partnership"
        categoryLabel="How would you like to work with us?"
        categories={partnershipTypes}
        category={type}
        onCategoryChange={setType}
        messageLabel="Tell us about your organisation and your idea"
        submitLabel="Send partnership enquiry"
        successText="Thank you. We have received your partnership enquiry."
        showOrganisation
      />
    </Card>
  );
}
