import { milestones } from "@/lib/content";

export default function Milestones() {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
      {milestones.map((m) => (
        <li key={m.date} className="border-t-2 border-indigo pt-5">
          <h3 className="text-2xl">{m.date}</h3>
          <p className="mt-2 leading-relaxed">{m.text}</p>
        </li>
      ))}
    </ol>
  );
}
