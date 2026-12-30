# The Chinelo Mbadugha Foundation (CMF)

The official web application for **The Chinelo Mbadugha Foundation (CMF)**, bringing nurse-led compassionate care, health education, maternal and child support, and community health outreach to underserved individuals and families.

## Tech Stack

- **Framework:** Next.js 16.4.6 (App Router, Turbopack)
- **UI & Language:** React 19.3.0, TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Cormorant Garamond and Manrope (Google Fonts)
- **Payments:** Paystack Inline Checkout with server-side transaction verification
- **Forms & Notifications:** EmailJS REST API

## Features & Pages

| Route | Description |
|---|---|
| `/` | Landing page with mission hero, foundation introduction, video showcase, focus areas, outreach gallery, and engagement sections. |
| `/about` | Foundation story, founder biography, professional credentials (RN, RPHN, BNSc), and core values. |
| `/donate` | Open-amount donations through Paystack, including server-side transaction verification and email notifications. |
| `/get-involved` | Volunteer and advocacy registration form. |
| `/partnership` | Organisational, clinical, and CSR partnership proposal form. |
| `/contact` | Contact form, mailing list subscription, and FAQs. |
| `/api/paystack/verify` | API route for verifying Paystack transactions using the secret key. |

## Project Structure

```text
├── app/
│   ├── api/
│   │   └── paystack/
│   │       └── verify/
│   │           └── route.ts
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── donate/
│   │   └── page.tsx
│   ├── get-involved/
│   │   └── page.tsx
│   ├── partnership/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── about/
│   ├── contact/
│   ├── donate/
│   ├── get-involved/
│   ├── landing/
│   ├── partnership/
│   ├── ui/
│   ├── Footer.tsx
│   ├── Header.tsx
│   └── Logo.tsx
│
├── lib/
│   └── emailjs.ts
│
├── public/
│   └── Static images and brand logos
│
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add your credentials:

```env
# EmailJS Configuration
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

# Paystack Configuration
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_your_public_key
PAYSTACK_SECRET_KEY=sk_test_your_secret_key
```

**Important:** Never commit `.env.local` or expose your Paystack secret key using a `NEXT_PUBLIC_` prefix.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Builds the application for production. |
| `npm run start` | Starts the production server. |
| `npm run lint` | Runs ESLint checks. |

---

**The Chinelo Mbadugha Foundation (CMF)**

*Compassionate care, health education, and community impact.*
