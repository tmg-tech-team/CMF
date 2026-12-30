export interface EmailJSPayload {
  form_type: "Contact" | "Get Involved" | "Partnership" | "Mailing List" | "Donation";
  from_name: string;
  from_email: string;
  phone?: string;
  organisation?: string;
  subject: string;
  category?: string;
  message: string;
}

export async function sendWithEmailJS(payload: EmailJSPayload): Promise<void> {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      "EmailJS is not configured yet. Please add NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to your .env.local file."
    );
  }

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        form_type: payload.form_type,
        from_name: payload.from_name,
        from_email: payload.from_email,
        phone: payload.phone || "Not provided",
        organisation: payload.organisation || "Not applicable",
        subject: payload.subject,
        category: payload.category || payload.form_type,
        message: payload.message,
        to_email: "hello@thechinelombadughafoundation.com",
        year: new Date().getFullYear().toString(),
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      errorText || "Failed to send your message. Please try again or email us directly."
    );
  }
}
