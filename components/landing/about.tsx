import { ButtonLink, Eyebrow, Section } from "@/components/ui/brand";
import { missionMeans } from "@/lib/content";

export default function About() {
  return (
    <Section>
      <Eyebrow>Why we exist</Eyebrow>
      <h2 className="max-w-5xl text-3xl leading-tight font-normal tracking-normal lg:text-5xl lg:leading-tight">
        Too many people face barriers to understanding their health and{" "}
        <em>finding the right care when they need it.</em> We exist to help close that gap.
      </h2>
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <p className="mb-8 text-lg leading-relaxed">
            The Chinelo Mbadugha Foundation brings together education, prevention, community engagement and responsible
            connections to healthcare services, helping individuals and families take informed steps towards better
            health.
          </p>
          <ButtonLink href="/about" tone="secondary">
            Read our story
          </ButtonLink>
        </div>
        <div>
          <h3 className="text-3xl">Our mission</h3>
          <p className="mt-3 leading-relaxed">
            To advance health literacy and improve access to essential preventive health services across communities
            through:
          </p>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {missionMeans.map((m) => (
              <li key={m} className="border-t border-line py-3.5 font-semibold text-night">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
