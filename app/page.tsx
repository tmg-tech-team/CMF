import Link from "next/link";
import { Hero } from "@/components/landing/Hero";
import About from "@/components/landing/about";
import Focus from "@/components/landing/Focus";
import Belief from "@/components/landing/Belief";
import Founder from "@/components/landing/Founder";
import GetInvolved from "@/components/landing/GetInvolved";
import StepsList from "@/components/StepsList";
import { ButtonLink, Card, Section, SectionHeading } from "@/components/ui/brand";
import { programmes } from "@/lib/content";
import { SITE_NAME, SLOGAN, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  `${SITE_NAME} | ${SLOGAN}`,
  "We make health knowledge more accessible, promote preventive awareness and connect underserved communities to appropriate healthcare services.",
  "/"
);

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Focus />
      <Founder />

      <Section>
        <SectionHeading
          eyebrow="Our programmes"
          title={
            <>
              Eight areas, <em>one purpose</em>
            </>
          }
          intro="Our eight programme areas are in development. They cover key areas of community health, with particular attention to the needs of underserved populations."
        />
        <ol className="mb-12 grid gap-x-16 md:grid-cols-2">
          {programmes.map((p) => (
            <li key={p.slug} className="border-t border-line">
              <Link
                href={`/programmes/${p.slug}`}
                className="group flex items-baseline gap-5 py-5 font-serif text-2xl leading-snug font-semibold text-night transition-colors hover:text-indigo-deep lg:text-[1.7rem]"
              >
                <span className="w-6 shrink-0 font-normal text-indigo">{p.number}</span>
                <span className="underline-offset-4 group-hover:underline">{p.title}</span>
              </Link>
            </li>
          ))}
        </ol>
        <ButtonLink href="/programmes">Explore Our Programmes</ButtonLink>
      </Section>

      <Section tone="pale">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              From a question <em>to the right care</em>
            </>
          }
          intro="We believe health education should lead to informed action. Our approach brings together five important steps."
        />
        <StepsList />
      </Section>

      <Belief />

      <Section>
        <SectionHeading
          eyebrow="Our commitment"
          title={
            <>
              Dignity, compassion <em>and clinical integrity</em>
            </>
          }
          intro="Our programmes are designed to respect the people and communities we serve, respond to their actual needs and operate in collaboration with qualified healthcare professionals and appropriate institutions. We believe in responsible health communication, ethical partnerships and transparent reporting."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="flex flex-col items-start lg:p-10">
            <h3 className="text-3xl">Measuring what matters</h3>
            <p className="mt-4 mb-8 leading-relaxed">
              Our measure of progress is not simply how many people we reach, but how effectively we help people move
              from information to informed action.
            </p>
            <div className="mt-auto">
              <ButtonLink href="/impact" tone="secondary">
                See our impact
              </ButtonLink>
            </div>
          </Card>
          <Card className="flex flex-col items-start lg:p-10">
            <h3 className="text-3xl">Knowledge is a step towards better health</h3>
            <p className="mt-4 mb-8 leading-relaxed">
              Explore accessible health information, educational resources and conversations designed to help you better
              understand your health.
            </p>
            <div className="mt-auto">
              <ButtonLink href="/resources" tone="secondary">
                Visit Our Resource Centre
              </ButtonLink>
            </div>
          </Card>
        </div>
      </Section>

      <GetInvolved />
    </>
  );
}
