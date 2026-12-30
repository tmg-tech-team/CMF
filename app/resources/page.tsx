import HealthDisclaimer from "@/components/HealthDisclaimer";
import HealthLibrary from "@/components/resources/HealthLibrary";
import { BulletList, ButtonLink, Card, PageHero, Section } from "@/components/ui/brand";
import { resourceFormats, resources } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Resource Centre",
  "Accessible health information to help individuals and families understand their wellbeing and make informed decisions.",
  "/resources"
);

export default function ResourcesPage() {
  return (
    <>
      <PageHero title={<>Learn. Understand. <em>Make informed decisions.</em></>}>
        <p>Knowledge is an important part of taking care of your health.</p>
        <p>
          Our resource centre provides accessible health information designed to help individuals and families better
          understand their wellbeing, recognise important health concerns and make informed decisions.
        </p>
        <p>Our resources are developed for educational purposes and do not replace professional medical advice.</p>
      </PageHero>

      <Section tone="white">
        {resources.length === 0 && (
          <Card tone="lavender" className="mb-10">
            <h2 className="text-2xl font-semibold">The library is being prepared</h2>
            <p className="mt-2 leading-relaxed">
              We will publish each resource after a qualified professional has reviewed it. These are the topics we plan
              to cover.
            </p>
          </Card>
        )}
        <h2 className="mb-6 text-4xl lg:text-5xl">Health library</h2>
        <HealthLibrary />
      </Section>

      <Section tone="pale">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 text-4xl lg:text-5xl">Formats we plan to publish</h2>
            <BulletList items={resourceFormats} />
          </div>
          <Card tone="dark" className="self-start">
            <h2 className="text-3xl font-semibold">Is there a topic you want explained?</h2>
            <p className="mt-3 mb-6 leading-relaxed">
              Suggest a topic for the library. For a personal health concern, please speak to a qualified health
              professional.
            </p>
            <ButtonLink href="/contact" tone="light">
              Suggest a topic
            </ButtonLink>
          </Card>
        </div>
      </Section>

      <HealthDisclaimer />
    </>
  );
}
