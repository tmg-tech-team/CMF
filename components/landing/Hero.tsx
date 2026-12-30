import Image from "next/image";
import HeroVideo from "@/components/landing/HeroVideo";
import { ButtonLink, glowClass } from "@/components/ui/brand";
import { CENTRAL_MESSAGE, SITE_NAME, heroVideo } from "@/lib/site";

const pillClass =
  "absolute flex items-center gap-2 rounded-full border border-line/60 bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg shadow-indigo/10 before:size-2 before:rounded-full before:bg-indigo";

const words = ["Educate", "Prevent", "Connect", "Dignity", "Compassion", "Community"];

export function Hero() {
  return (
    <>
      <section className={`${glowClass} overflow-hidden px-5 py-14 text-body sm:px-8 lg:py-20`}>
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-sm font-semibold text-indigo-deep">
              <span aria-hidden="true" className="h-px w-5 shrink-0 bg-indigo sm:w-10" />
              {CENTRAL_MESSAGE}
            </p>
            <h1 className="text-[3.25rem] leading-[1.02] sm:text-7xl lg:text-[5.25rem]">
              Informed lives.
              <br />
              <em>Healthier</em> communities.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
              We work to make trustworthy health knowledge and appropriate care more accessible to underserved
              communities, through education, prevention and partnerships with qualified healthcare professionals.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/donate">Support Our Mission</ButtonLink>
              <ButtonLink href="/programmes" tone="secondary" arrow={false}>
                Discover Our Work
              </ButtonLink>
            </div>
          </div>

          {/* Set heroVideo in lib/site.ts and it takes the logo's place. */}
          <div className="relative mx-auto aspect-square w-full max-w-[19rem] rounded-full border border-line p-6 sm:max-w-md">
            <div className="size-full rounded-full border border-dashed border-line p-6">
              {heroVideo ? (
                <HeroVideo {...heroVideo} />
              ) : (
                <div className="grid size-full place-items-center rounded-full bg-white shadow-2xl shadow-indigo/20">
                  <Image src="/logo2.png" alt={SITE_NAME} width={300} height={177} loading="eager" className="w-[78%]" />
                </div>
              )}
            </div>
            <div aria-hidden="true" className="pointer-events-none">
              <span className={`${pillClass} top-[8%] left-0`}>Educate</span>
              <span className={`${pillClass} top-[20%] -right-2 sm:top-[46%] sm:-right-3`}>Prevent</span>
              <span className={`${pillClass} bottom-[6%] left-[8%]`}>Connect to care</span>
            </div>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="group overflow-hidden bg-night py-5 text-line">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {words.map((w) => (
                <span key={w} className="flex items-center font-serif text-2xl italic lg:text-3xl">
                  <span className="px-8">{w}</span>
                  <span className="text-base text-[#8f95d6] not-italic">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
