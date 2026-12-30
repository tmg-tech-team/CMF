import Milestones from "@/components/Milestones";
import { BulletList, ButtonLink, Card, PageHero, Section, SectionHeading } from "@/components/ui/brand";
import { measurementStages, reportTypes, reports } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Our Impact",
  "How we measure progress, our milestones so far, and the reports we will publish.",
  "/impact"
);

export default function ImpactPage() {
  return (
    <>
      <PageHero title={<>Measuring <em>what matters</em></>}>
        <p>
          We believe that meaningful impact goes beyond the number of people who see our content or attend our
          programmes.
        </p>
        <p>
          We are committed to understanding whether our work improves health knowledge, encourages appropriate preventive
          action and helps people connect with qualified healthcare services.
        </p>
      </PageHero>

      <Section tone="white" id="milestones">
        <SectionHeading title="Our journey so far" />
        <Milestones />
      </Section>

      <Section tone="pale" id="results">
        <SectionHeading title="Verified results" />
        <p className="max-w-3xl text-lg leading-relaxed">
          We are checking our 2023 records before we publish figures. Our eight programme areas are in development, so
          they do not have results yet. We will share both here once the evidence is ready.
        </p>
      </Section>

      <Section tone="white" id="measurement">
        <SectionHeading
          title={<>We measure change, <em>not just numbers reached</em></>}
          intro="Our measure of progress is not simply how many people we reach, but how effectively we help people move from information to informed action."
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {measurementStages.map((s) => (
            <li key={s.title}>
              <Card className="h-full lg:p-6">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed">{s.text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="pale" id="reports">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Reports" />
            {reports.length > 0 ? (
              <ul className="space-y-4">
                {reports.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} className="text-lg font-bold underline">
                      {r.title}
                    </a>
                    <p>
                      {r.type}, {r.date}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-lg leading-relaxed">
                We have not published a report yet. We will add each one here when its records exist.
              </p>
            )}
          </div>
          <Card tone="dark">
            <h3 className="mb-4 text-2xl">What we will publish over time</h3>
            <BulletList items={reportTypes} />
          </Card>
        </div>
      </Section>

      <Section tone="white" id="accountability">
        <SectionHeading
          title="Accountability"
          intro="Our commitment is to communicate our progress honestly, acknowledge limitations and continuously improve the way we serve communities."
        />
        <ButtonLink href="/policies/donations">
          Read our donations policy
        </ButtonLink>
      </Section>
    </>
  );
}
