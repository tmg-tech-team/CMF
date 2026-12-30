import { CONTACT_EMAIL } from "@/lib/site";
import { disclaimer } from "@/lib/content";

export interface Policy {
  slug: string;
  title: string;
  intro: string;
  /** Drafts show a notice and stay out of search engines. Set to false once the foundation approves. */
  draft: boolean;
  sections: { heading: string; paragraphs: string[] }[];
}

export const policies: Policy[] = [
  {
    slug: "privacy",
    title: "Privacy policy",
    intro: "How we handle the personal information you share through this website.",
    draft: true,
    sections: [
      {
        heading: "What we collect",
        paragraphs: [
          "We collect only what you give us in our forms: your name, email address, phone number, organisation, enquiry type and message. If you donate, we also receive your donation amount, purpose and payment reference.",
          "Please do not send medical records or details of a health condition through our forms.",
        ],
      },
      {
        heading: "Why we use it",
        paragraphs: [
          "We use your information to answer your enquiry, arrange volunteering or partnerships, acknowledge donations and, if you subscribe, send you foundation news. We do not sell personal information.",
        ],
      },
      {
        heading: "Services that help us",
        paragraphs: [
          "EmailJS delivers messages from our forms. Paystack processes donations; card and bank details are entered with Paystack and we do not receive them. Vercel hosts this website and may process technical information such as IP addresses. These services may process information outside Nigeria.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Under the Nigeria Data Protection Act 2023, you can ask to see, correct or delete your information, object to its use, or withdraw your consent. You can also complain to the Nigeria Data Protection Commission.",
          `To make a request, or to unsubscribe, email ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of use",
    intro: "The terms that apply when you use this website.",
    draft: true,
    sections: [
      {
        heading: "Using this website",
        paragraphs: [
          "You may use this website for lawful, personal and educational purposes. Do not misuse it, try to disrupt it, or send false or harmful information through its forms.",
        ],
      },
      {
        heading: "Health information",
        paragraphs: [
          "Content on this website is for general health education only. It is not medical advice. Please read our health disclaimer.",
        ],
      },
      {
        heading: "Our content",
        paragraphs: [
          "The foundation’s name, logo and original content belong to the foundation or are used with permission. Please ask us before republishing them.",
        ],
      },
      {
        heading: "Other websites",
        paragraphs: ["We are not responsible for the content or privacy practices of websites we link to."],
      },
    ],
  },
  {
    slug: "health-disclaimer",
    title: "Health disclaimer",
    intro: "Please read this before you rely on any health information on this website.",
    draft: false,
    sections: [{ heading: "Health information disclaimer", paragraphs: disclaimer }],
  },
  {
    slug: "safeguarding",
    title: "Safeguarding",
    intro: "Our commitment to the safety and dignity of everyone who takes part in our work.",
    draft: true,
    sections: [
      {
        heading: "Our commitment",
        paragraphs: [
          "Everyone who takes part in our work should be safe and treated with dignity. We do not accept abuse, exploitation, harassment or discrimination. Children and adults at risk need particular care.",
        ],
      },
      {
        heading: "Volunteers and champions",
        paragraphs: [
          "Volunteers and Health Champions work within defined roles. They must not present themselves as medical practitioners unless they are appropriately qualified and authorised.",
        ],
      },
      {
        heading: "Photographs and stories",
        paragraphs: [
          "We ask for consent before using anyone’s picture or story. For children, we ask a parent or guardian. Personal health stories must never be exploited for publicity.",
        ],
      },
      {
        heading: "Raising a concern",
        paragraphs: [
          `If someone is in immediate danger, contact the emergency services first. To raise a concern about our work, email ${CONTACT_EMAIL} with the subject “Safeguarding”.`,
        ],
      },
    ],
  },
  {
    slug: "donations",
    title: "Donations policy",
    intro: "How donations to the foundation are received and used.",
    draft: true,
    sections: [
      {
        heading: "How donations are received",
        paragraphs: ["Online donations are made in Nigerian naira and processed by Paystack. Each payment has a reference. Please keep it."],
      },
      {
        heading: "How donations are used",
        paragraphs: [
          "Donations support health education, preventive outreach, screening partnerships, community programmes and the costs of running them responsibly.",
          "You can tell us which area you prefer. We will consider your preference, but may use a donation where the need is greatest.",
        ],
      },
      {
        heading: "Mistakes and questions",
        paragraphs: [
          `If you donated by mistake or entered the wrong amount, email ${CONTACT_EMAIL} with your payment reference as soon as you can.`,
        ],
      },
      {
        heading: "Accountability",
        paragraphs: ["We will publish financial accountability reports on our Impact page as they become available."],
      },
    ],
  },
];
