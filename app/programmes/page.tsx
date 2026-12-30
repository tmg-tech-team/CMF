import Link from "next/link";
import ProgrammeCard from "@/components/programmes/ProgrammeCard";
import StepsList from "@/components/StepsList";
import HealthDisclaimer from "@/components/HealthDisclaimer";
import { ButtonLink, Card, PageHero, Section, SectionHeading } from "@/components/ui/brand";
import { programmes } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Our Programmes",
  "Eight programme areas in development, from community health literacy to mobile outreach, and the four we plan to start with.",
  "/programmes"
);

export default function ProgrammesPage() {
  const yearOne = programmes.filter((p) => p.yearOneRole);
  const later = programmes.filter((p) => !p.yearOneRole);

  return (
    <>
      <PageHero title={<>Our <em>programmes</em></>}>
        <p>
          Our eight programme areas are in development. Each one is designed to help people move from information to
          informed action.
        </p>
      </PageHero>

      <Section tone="white">
        <SectionHeading title="Eight programme areas" />
        <ul className="grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <li key={p.slug}>
              <ProgrammeCard programme={p} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="pale" id="priorities">
        <SectionHeading
          title={<>Year one <em>starts with four</em></>}
          intro="We would rather begin with a few programmes and do them well."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {yearOne.map((p) => (
            <li key={p.slug}>
              <Card className="h-full">
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-3">{p.yearOneRole}</p>
              </Card>
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-2xl">Next, as funding, clinical partnerships and capacity grow</h3>
        <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
          {later.map((p) => (
            <li key={p.slug} className="border-t border-line py-3">
              <Link href={`/programmes/${p.slug}`} className="underline-offset-4 hover:underline">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" id="how-we-work">
        <SectionHeading
          title={<>How <em>we work</em></>}
          intro="Our approach is built around the understanding that meaningful health education should lead to informed action."
        />
        <StepsList />
        <div className="mt-12 grid gap-x-12 gap-y-4 leading-relaxed lg:grid-cols-2">
          <p>
            We begin by listening to communities and understanding their health information needs. We then provide
            accessible, evidence-based education through digital platforms, community sessions and partnerships.
          </p>
          <p>
            Where appropriate, we connect people to qualified healthcare professionals and preventive services. Through
            responsible follow-up and continuous evaluation, we seek to understand whether our programmes are helping
            people take the next appropriate step.
          </p>
        </div>
      </Section>

      <Section tone="white" id="take-part">
        <SectionHeading
          title="How to take part"
          intro="Tell us if you would like to attend, volunteer or bring a programme to your community."
        />
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/get-involved">
            Get Involved
          </ButtonLink>
          <ButtonLink href="/contact" tone="secondary">
            Ask about a programme
          </ButtonLink>
        </div>
      </Section>

      <HealthDisclaimer />
    </>
  );
}
