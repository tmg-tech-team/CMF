import ContactSection from "@/components/contact/ContactSection";
import { PageHero, Section } from "@/components/ui/brand";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Contact Us",
  "Contact the foundation about programmes, partnerships, donations, volunteering, media or health resources.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      <PageHero title={<>Let’s <em>connect</em></>}>
        <p>We believe meaningful change begins with conversations.</p>
        <p>
          Whether you are interested in our programmes, exploring a partnership, looking to volunteer or seeking more
          information about our work, we would be glad to hear from you.
        </p>
      </PageHero>
      <Section tone="white">
        <ContactSection />
      </Section>
    </>
  );
}
