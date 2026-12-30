import DonateSection from "@/components/donate/DonateSection";
import { BulletList, PageHero, Section } from "@/components/ui/brand";
import { CONTACT_EMAIL, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Donate",
  "Support health education, preventive outreach, screening partnerships and community programmes.",
  "/donate"
);

export default function DonatePage() {
  return (
    <>
      <PageHero title={<>Support <em>the work</em></>}>
        <p>
          Your support can help make reliable health information and preventive health opportunities more accessible to
          underserved communities.
        </p>
      </PageHero>
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-4xl lg:text-5xl">What your gift can support</h2>
            <div className="mt-5">
              <BulletList
                items={["Health education", "Preventive outreach", "Screening partnerships", "Community programmes"]}
              />
            </div>
            <p className="mt-6 leading-relaxed">
              Our programmes are in development. Contributions can help strengthen our education, outreach and
              partnerships that connect people to appropriate care.
            </p>
            <p className="mt-6 leading-relaxed">
              Questions about giving, or corporate sponsorship?{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold break-all text-indigo-deep underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <DonateSection />
        </div>
      </Section>
    </>
  );
}
