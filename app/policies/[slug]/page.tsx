import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Card, PageHero, Section } from "@/components/ui/brand";
import { policies } from "@/lib/policies";
import { pageMeta } from "@/lib/site";

export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}

async function getPolicy(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return policies.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const p = await getPolicy(params);
  return pageMeta(p.title, p.intro, `/policies/${p.slug}`, { index: !p.draft });
}

export default async function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  const p = await getPolicy(params);
  return (
    <>
      <PageHero title={p.title}>
        <p>{p.intro}</p>
      </PageHero>
      <Section tone="white">
        <div className="max-w-3xl space-y-10">
          {p.draft && (
            <Card tone="lavender">
              <p>
                <strong>Draft.</strong> The foundation is still reviewing this policy, so it may change.
              </p>
            </Card>
          )}
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-3xl font-semibold">{s.heading}</h2>
              <div className="mt-3 space-y-3 leading-relaxed wrap-anywhere">
                {s.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
