import { ButtonLink, Eyebrow, Section } from "@/components/ui/brand";

/** The monogram holds the portrait's place until an approved photograph is ready. */
export default function Founder() {
  return (
    <Section tone="dark">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <div className="mx-auto w-full max-w-sm rounded-[2.5rem] bg-linear-to-br from-indigo to-night p-5 shadow-2xl shadow-black/40">
          <div className="flex aspect-[4/5] flex-col items-center justify-end rounded-[1.75rem] border border-white/20 pb-8 text-center text-white">
            <span aria-hidden="true" className="my-auto font-serif text-[9rem] leading-none font-medium">
              CM
            </span>
            <p className="font-serif text-2xl">Chinelo Mbadugha</p>
            <p className="mt-1 text-sm text-lavender">Nurse and founder</p>
          </div>
        </div>
        <div>
          <Eyebrow>Meet the founder</Eyebrow>
          <h2 className="text-4xl lg:text-6xl">
            A vision rooted in <em>better health</em>
          </h2>
          <div className="mt-7 mb-9 max-w-xl space-y-4 text-lg leading-relaxed">
            <p>
              Founded by nurse Chinelo Mbadugha, the foundation is built on the understanding that education must connect
              people to appropriate care.
            </p>
            <p>
              Chinelo began this work through nurse-led self-care education, including The Woman’s Self-Care and Self
              Healthcare Week.
            </p>
          </div>
          <ButtonLink href="/about#founder" tone="light">
            Meet the founder
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
