import { Card, Section, SectionHeading } from "@/components/ui/brand";
import { SITE_NAME } from "@/lib/site";

/** Add the approved biography, title, qualifications and portrait here once confirmed. */
export default function AboutFounder() {
  return (
    <Section tone="white" id="founder">
      <SectionHeading eyebrow="Meet the founder" title={<>A vision rooted in <em>better health</em></>} />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <Card tone="lavender" className="self-start">
          <p className="font-serif text-3xl font-semibold text-ink">Chinelo Mbadugha</p>
          <p className="mt-2">Nurse and founder</p>
          <p className="mt-4 leading-relaxed">
            Chinelo began this work through nurse-led self-care education, including The Woman’s Self-Care and Self
            Healthcare Week.
          </p>
        </Card>
        <div className="space-y-4 text-lg leading-relaxed">
          <p>
            {SITE_NAME} represents a commitment to making health information more accessible and helping individuals and
            communities take informed steps towards better health.
          </p>
          <p>
            Built on the understanding that education must connect people to appropriate care, the foundation seeks to
            create opportunities for learning, prevention, community participation and responsible healthcare access.
          </p>
          <p>
            Through this work, we are building an institution that places people, dignity and health education at the
            centre of its mission.
          </p>
        </div>
      </div>
    </Section>
  );
}
