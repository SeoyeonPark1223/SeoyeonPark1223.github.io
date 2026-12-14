import Link from "next/link";
import { ArrowLeft, Award } from "lucide-react";

import { TagList } from "@/components/tag-list";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/content";

export function CaseStudyHeader({
  item,
  back,
}: {
  item: CaseStudy;
  back: { label: string; href: string };
}) {
  const facts = [
    { label: "Role", value: item.role },
    { label: "Period", value: item.period },
    ...(item.team ? [{ label: "Team", value: item.team }] : []),
  ];

  return (
    <header className="relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]"
      />
      <div className="container-page relative pt-10 pb-8 sm:pb-10">
        <Link
          href={back.href}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          {back.label}
        </Link>

        <p className="meta-label mt-10">{item.kind === "experience" ? "Experience" : item.tagline}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-balance sm:text-5xl">
          {item.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {item.summary}
        </p>

        {item.status || item.award ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {item.status ? (
              <Badge variant="outline" className="gap-1.5">
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                {item.status}
              </Badge>
            ) : null}
            {item.award ? (
              <Badge variant="inverted" className="h-auto min-h-6 gap-1.5 py-1 text-left whitespace-normal">
                <Award />
                {item.award}
              </Badge>
            ) : null}
          </div>
        ) : null}

        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="meta-label">{fact.label}</dt>
              <dd className="mt-1 text-sm">{fact.value}</dd>
            </div>
          ))}
          <div className="basis-full">
            <dt className="meta-label">Stack</dt>
            <dd className="mt-2">
              <TagList items={item.stack} />
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
