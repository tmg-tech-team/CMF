import Link from "next/link";
import Image from "next/image";
import NewsletterForm from "@/components/NewsletterForm";
import { CONTACT_EMAIL, SITE_NAME, SLOGAN, navLinks, socialLinks } from "@/lib/site";
import { policies } from "@/lib/policies";

const linkClass = "inline-block py-1 underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="bg-ink px-5 py-14 text-white [--heading:#fff] [--subheading:#fff] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/logo.png" alt={SITE_NAME} width={180} height={107} />
            <p className="mt-5 font-serif text-xl">{SLOGAN}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} mt-2 text-sm wrap-anywhere text-line`}>
              {CONTACT_EMAIL.split("@")[0]}@
              <wbr />
              {CONTACT_EMAIL.split("@")[1]}
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-2 font-sans text-base tracking-normal">Explore</h2>
            <ul className="text-line">
              {[...navLinks, { name: "Partner With Us", href: "/partnership" }, { name: "Contact Us", href: "/contact" }, { name: "Donate", href: "/donate" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Policies">
            <h2 className="mb-2 font-sans text-base tracking-normal">Policies</h2>
            <ul className="text-line">
              {policies.map((p) => (
                <li key={p.slug}>
                  <Link href={`/policies/${p.slug}`} className={linkClass}>
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
            {socialLinks.length > 0 && (
              <>
                <h2 className="mt-6 mb-2 font-sans text-base tracking-normal">Follow us</h2>
                <ul className="text-line">
                  {socialLinks.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} className={linkClass}>
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </nav>

          <NewsletterForm />
        </div>

        <div className="mt-12 space-y-3 border-t border-white/15 pt-6 text-sm text-line">
          <p>
            <strong>Health information disclaimer:</strong> This website is for general health education. It does not
            replace professional medical advice, diagnosis or treatment. In an emergency, seek immediate medical
            attention from an appropriate healthcare facility.{" "}
            <Link href="/policies/health-disclaimer" className="underline">
              Read the full disclaimer
            </Link>
            .
          </p>
          <p>&copy; 2026 {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
