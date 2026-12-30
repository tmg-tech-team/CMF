import Link from "next/link";
import type { Programme } from "@/lib/content";
import { Card, StatusTag } from "@/components/ui/brand";

export default function ProgrammeCard({ programme: p }: { programme: Programme }) {
  return (
    <Card className="flex h-full flex-col transition-colors hover:border-indigo">
      <div className="flex items-center justify-between gap-4">
        <span aria-hidden="true" className="font-serif text-5xl text-indigo/50">
          {p.number}
        </span>
        <StatusTag>{p.status}</StatusTag>
      </div>
      <h3 className="mt-5 text-3xl">
        <Link href={`/programmes/${p.slug}`} className="underline-offset-4 hover:underline">
          {p.title}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed">{p.summary}</p>
      <p className="mt-4 leading-relaxed">
        <strong>Focus:</strong> {p.focus}
      </p>
    </Card>
  );
}
