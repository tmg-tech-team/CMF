import { disclaimer } from "@/lib/content";
import { Card } from "@/components/ui/brand";

export default function HealthDisclaimer() {
  return (
    <aside aria-label="Health information disclaimer" className="bg-paper px-5 text-body py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Card tone="lavender">
          <h2 className="text-2xl font-semibold">Health information disclaimer</h2>
          <div className="mt-4 space-y-3 leading-relaxed">
            {disclaimer.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Card>
      </div>
    </aside>
  );
}
