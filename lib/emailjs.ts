import { CONTACT_EMAIL } from "@/lib/site";

const SEND_FAILED = `We could not send your message. Please email us at ${CONTACT_EMAIL}.`;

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
    console.error("EmailJS is not configured. Set the NEXT_PUBLIC_EMAILJS_* environment variables.");
    throw new Error(SEND_FAILED);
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
        to_email: CONTACT_EMAIL,
        year: new Date().getFullYear().toString(),
      },
    }),
  });

  if (!response.ok) {
    console.error("EmailJS request failed:", response.status, await response.text().catch(() => ""));
    throw new Error(SEND_FAILED);
  }
}
