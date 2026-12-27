import { Award } from "lucide-react";

import { DetailHeader } from "@/components/case-study/detail-header";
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
    <DetailHeader
      back={back}
      eyebrow={item.kind === "experience" ? "Experience" : item.tagline}
      title={item.title}
      summary={item.summary}
    >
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
    </DetailHeader>
  );
}
