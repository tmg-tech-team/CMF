import { steps } from "@/lib/content";

/** One heartbeat above each of the five columns, echoing the pulse in the logo. */
const pulse = [0, 249.6, 499.2, 748.8, 998.4]
  .map((x) => `${x ? "L" : "M"}${x} 40h14l8-10 10 24 14-50 14 44 8-8h12`)
  .join("")
  .concat("L1216 40");

export default function StepsList() {
  return (
    <>
      <svg viewBox="0 0 1216 60" aria-hidden="true" className="mb-4 hidden w-full lg:block">
        <path
          d={pulse}
          pathLength={1}
          className="draw fill-none stroke-(--accent) stroke-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-5 lg:block">
            <span aria-hidden="true" className="w-8 shrink-0 font-serif text-5xl leading-none text-(--accent)">
              {i + 1}
            </span>
            <div>
              <h3 className="text-[1.7rem] lg:mt-3">{s.title}</h3>
              <p className="mt-2 leading-relaxed">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
