import PartnershipSection from "@/components/partnership/PartnershipSection";
import { Card, PageHero, Section, SectionHeading } from "@/components/ui/brand";
import { partnerKinds } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Partner With Us",
  "We welcome partnerships with healthcare providers, institutions, community organisations, companies and donors.",
  "/partnership"
);

export default function PartnershipPage() {
  return (
    <>
      <PageHero title={<>Building healthier communities <em>together</em></>}>
        <p>Improving community health requires collaboration.</p>
        <p>
          The Chinelo Mbadugha Foundation recognises the importance of working with qualified healthcare professionals,
          hospitals, government institutions, community organisations, development partners and responsible private-sector
          organisations.
        </p>
        <p>
          Through these partnerships, we seek to expand access to health education, support preventive initiatives,
          strengthen referral pathways and reach communities that need greater attention.
        </p>
      </PageHero>

      <Section tone="white">
        <SectionHeading
          title={<>Every partner has <em>a part to play</em></>}
          intro="We welcome partnerships with organisations and individuals who share our commitment to informed health decisions and healthier communities."
        />
        <ul className="mb-16 grid gap-5 md:grid-cols-2">
          {partnerKinds.map((k) => (
            <li key={k.title}>
              <Card className="h-full">
                <h3 className="text-2xl">{k.title}</h3>
                <p className="mt-2 leading-relaxed">{k.text}</p>
              </Card>
            </li>
          ))}
        </ul>
        <PartnershipSection />
      </Section>
    </>
  );
}
