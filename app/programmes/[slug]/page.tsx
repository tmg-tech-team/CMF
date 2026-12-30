import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HealthDisclaimer from "@/components/HealthDisclaimer";
import { BulletList, ButtonLink, Card, PageHero, Section, StatusTag } from "@/components/ui/brand";
import { programmes } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export function generateStaticParams() {
  return programmes.map(({ slug }) => ({ slug }));
}

async function getProgramme(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return programmes.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/programmes/[slug]">): Promise<Metadata> {
  const p = await getProgramme(params);
  return pageMeta(p.title, p.summary, `/programmes/${p.slug}`);
}

export default async function ProgrammePage({ params }: PageProps<"/programmes/[slug]">) {
  const p = await getProgramme(params);
  const next = programmes[p.number % programmes.length];
  const lists = [
    { title: "What we aim to do", items: p.objectives },
    { title: "Planned activities", items: p.activities },
    { title: "Who it is for", items: p.beneficiaries },
    { title: "Partners we want to work with", items: p.partners },
    { title: "How we plan to measure it", items: p.measures },
  ];

  return (
    <>
      <PageHero title={p.title}>
        <p>
          <StatusTag>{p.status}</StatusTag>
        </p>
        <p>{p.summary}</p>
      </PageHero>

      <Section tone="white">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-4xl lg:text-5xl">Why it matters</h2>
          <p className="mt-4 text-lg leading-relaxed">{p.problem}</p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>Focus:</strong> {p.focus}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lists.map((l) => (
            <Card key={l.title}>
              <h2 className="mb-4 text-2xl font-semibold">{l.title}</h2>
              <BulletList items={l.items} />
            </Card>
          ))}
          <Card tone="lavender">
            <h2 className="mb-4 text-2xl font-semibold">Take part</h2>
            <p className="mb-6 leading-relaxed">
              This programme is still being developed. Tell us if you would like to support it or hear when it starts.
            </p>
            <ButtonLink href="/get-involved">
              Get Involved
            </ButtonLink>
          </Card>
        </div>
        <nav aria-label="Programmes" className="mt-12 flex flex-wrap justify-between gap-4 font-bold text-indigo-deep">
          <Link href="/programmes" className="py-2 underline">
            All programmes
          </Link>
          <Link href={`/programmes/${next.slug}`} className="py-2 underline">
            Next: {next.title}
          </Link>
        </nav>
      </Section>

      <HealthDisclaimer />
    </>
  );
}
