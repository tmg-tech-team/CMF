import { ButtonLink, Card, Section, SectionHeading } from "@/components/ui/brand";

export default function GetInvolved() {
  return (
    <Section>
      <Card tone="lavender" className="lg:p-14">
        <SectionHeading
          eyebrow="Get involved"
          title={
            <>
              Building healthier communities <em>together</em>
            </>
          }
        />
        <div className="-mt-4 mb-8 max-w-3xl space-y-4 text-lg leading-relaxed">
          <p>
            Meaningful progress requires collective effort. Whether you are a healthcare professional, organisation,
            donor, volunteer or community advocate, there is an opportunity to contribute to this mission.
          </p>
          <p>Partner with us, support our programmes or become part of our growing community.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/donate">Donate</ButtonLink>
          <ButtonLink href="/get-involved#volunteer" tone="secondary">
            Become a Volunteer
          </ButtonLink>
          <ButtonLink href="/partnership" tone="secondary">
            Partner With Us
          </ButtonLink>
        </div>
      </Card>
    </Section>
  );
}
