import Icon, { type IconName } from "@/components/ui/Icon";

const beliefs: { icon: IconName; title: string; text: string }[] = [
  { icon: "lightbulb", title: "Informed", text: "Clear, understandable and reliable answers to everyday health questions." },
  { icon: "handHeart", title: "Respected", text: "Dignity, privacy and consent for everyone who takes part." },
  { icon: "handshake", title: "Supported", text: "Guidance towards qualified and appropriate care." },
];

export default function Belief() {
  return (
    <section className="relative overflow-hidden bg-indigo bg-linear-to-br from-indigo to-night px-5 py-20 text-white [--accent:var(--color-line)] [--heading:#fff] [--subheading:#fff] sm:px-8 lg:py-32">
      {/* The heart from the logo, as a quiet shape behind the text. */}
      <svg
        viewBox="0 0 540 500"
        aria-hidden="true"
        className="absolute -top-16 left-1/2 w-[44rem] max-w-none fill-white/[0.05]"
      >
        <path d="M270 120C235 25 170 0 125 0 55 0 0 55 0 135c0 130 130 265 270 365 140-100 270-235 270-365C540 55 485 0 415 0c-45 0-110 25-145 120Z" />
      </svg>

      <div className="reveal relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-24">
        <h2 className="text-[2.6rem] leading-[1.08] lg:text-[4.25rem]">
          Everyone deserves to be <em>informed, respected and supported</em> in making decisions about their health.
        </h2>
        <ul>
          {beliefs.map((b) => (
            <li key={b.title} className="flex gap-5 border-t border-white/25 py-6 last:border-b">
              <Icon name={b.icon} className="size-10 text-line" />
              <div>
                <h3 className="text-[1.7rem]">{b.title}</h3>
                <p className="mt-1 leading-relaxed text-lavender">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
