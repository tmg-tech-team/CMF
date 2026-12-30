"use client";

import { useState } from "react";
import { Card } from "@/components/ui/brand";
import { fieldClass } from "@/components/ui/Dropdown";
import { resourceCategories, resources } from "@/lib/content";

export default function HealthLibrary() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matches = (...text: string[]) => text.join(" ").toLowerCase().includes(q);

  const foundResources = resources.filter((r) => matches(r.title, r.summary, r.category, r.format));
  const foundCategories = resourceCategories.filter((c) => matches(c.title, ...c.topics));

  return (
    <>
      <label htmlFor="library-search" className="mb-2 block font-bold">
        Search the health library by topic or category
      </label>
      <input
        id="library-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="For example: blood pressure"
        className={`${fieldClass} max-w-2xl`}
      />
      <p role="status" className="mt-3">
        {q &&
          (foundCategories.length + foundResources.length === 0
            ? "Nothing matches yet. Try another word."
            : `${foundCategories.length} topic areas and ${foundResources.length} resources found.`)}
      </p>

      {foundResources.length > 0 && (
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {foundResources.map((r) => (
            <li key={r.href}>
              <Card className="h-full">
                <p className="text-sm">
                  {r.format} · {r.category}
                </p>
                <h3 className="mt-2 text-2xl">
                  <a href={r.href} className="underline">
                    {r.title}
                  </a>
                </h3>
                <p className="mt-2">{r.summary}</p>
                <p className="mt-3 text-sm">Reviewed by {r.reviewedBy}</p>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {foundCategories.map((c) => (
          <li key={c.title}>
            <Card className="h-full">
              <h3 className="text-2xl">{c.title}</h3>
              <p className="mt-3 leading-relaxed">{c.topics.join(", ")}</p>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
