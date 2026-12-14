import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BulletList } from "@/components/bullet-list";
import { Section, type HomeSectionProps } from "@/components/section";
import { TagList } from "@/components/tag-list";
import { caseStudyHref, experience } from "@/content";

export function Work({ index }: HomeSectionProps) {
  return (
    <Section
      id="work"
      index={index}
      eyebrow="Work"
      title="Experience"
      description="Who I built for, the problem they had, and what changed after I shipped."
    >
      <ol className="flex flex-col gap-4">
        {experience.map((item) => (
          <li key={item.slug}>
            <Link
              href={caseStudyHref(item)}
              className="group block rounded-lg border bg-background p-6 transition-colors hover:border-border-strong hover:bg-background-subtle sm:p-7"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {item.title}
                  <span className="font-normal text-muted-foreground"> · {item.role}</span>
                </h3>
                <p className="shrink-0 font-mono text-xs text-subtle-foreground">{item.period}</p>
              </div>

              {item.context ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  <span className="mr-2 meta-label">
                    {item.context.label}
                  </span>
                  {[item.context.text].flat().join(" ")}
                </p>
              ) : null}

              <BulletList
                items={item.highlights}
                className="mt-5"
                itemClassName="text-[15px] leading-relaxed"
              />

              <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                <TagList items={item.stack} limit={6} />
                <span className="inline-flex items-center gap-1 text-sm font-medium">
                  Read case study
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  );
}
