import Icon, { type IconName } from "@/components/ui/Icon";
import { Card, Section, SectionHeading } from "@/components/ui/brand";
import { whatWeDo } from "@/lib/content";

/** One icon per item in `whatWeDo`, in the same order. */
const icons: IconName[] = ["book", "shield", "people", "stethoscope"];

export default function Focus() {
  return (
    <Section tone="pale">
      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            From awareness <em>to appropriate care</em>
          </>
        }
        intro="Our work focuses on making health knowledge accessible and strengthening the connection between awareness and appropriate care."
      />
      <ul className="grid gap-6 md:grid-cols-2">
        {whatWeDo.map((w, i) => (
          <li key={w.title}>
            <Card className="flex h-full flex-col gap-5 sm:flex-row">
              <Icon name={icons[i]} className="size-12 text-indigo" />
              <div>
                <h3 className="text-[1.7rem]">{w.title}</h3>
                <p className="mt-2 leading-relaxed">{w.text}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
