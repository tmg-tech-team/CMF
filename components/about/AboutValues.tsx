import { Card, Section, SectionHeading } from "@/components/ui/brand";
import { values } from "@/lib/content";

export default function AboutValues() {
  return (
    <Section tone="white" id="values">
      <SectionHeading title={<>Eight values that <em>guide every decision</em></>} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <li key={v.title}>
            <Card className="h-full">
              <h3 className="text-2xl">{v.title}</h3>
              <p className="mt-3 leading-relaxed">{v.text}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
