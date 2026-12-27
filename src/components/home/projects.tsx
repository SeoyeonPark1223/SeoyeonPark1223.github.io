import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { BulletList } from "@/components/bullet-list";
import { Section, type HomeSectionProps } from "@/components/section";
import { TagList } from "@/components/tag-list";
import { Badge } from "@/components/ui/badge";
import { caseStudyHref, education, projects, schoolHref, type Project } from "@/content";

function FeaturedCard({ item }: { item: Project }) {
  return (
    <Link
      href={caseStudyHref(item)}
      className="group flex h-full flex-col rounded-lg border bg-background p-6 transition-colors hover:border-border-strong hover:bg-background-subtle sm:p-7"
    >
      <div className="flex h-5 items-center justify-between gap-3">
        <p className="meta-label">
          {item.tagline}
        </p>
        {item.status ? (
          <Badge variant="outline" size="sm" className="gap-1.5">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            {item.status}
          </Badge>
        ) : null}
      </div>

      <h3 className="mt-3 text-xl font-semibold tracking-tight">{item.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {[item.role, item.team].filter(Boolean).join(" · ")}
      </p>
      <p className="mt-1 font-mono text-xs text-subtle-foreground">{item.period}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-pretty">{item.summary}</p>

      <BulletList
        items={item.highlights}
        className="mt-5"
        itemClassName="text-sm leading-relaxed text-muted-foreground"
      />

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
        <TagList items={item.stack} limit={4} />
        <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
    </Link>
  );
}

export function Projects({ index }: HomeSectionProps) {
  const featured = projects.filter((item) => item.featured);
  const more = [
    ...projects
      .filter((item) => !item.featured)
      .map((item) => ({
        href: caseStudyHref(item),
        title: item.title,
        tagline: item.tagline,
        period: item.period,
      })),
    ...education.map((item) => ({
      href: schoolHref(item),
      title: item.projectsTitle,
      tagline: item.tagline,
      period: item.period,
    })),
  ];

  return (
    <Section
      id="projects"
      index={index}
      eyebrow="Projects"
      title="Projects"
      description="Things I built outside of work: a solo agent project, a shipped app, and team builds from clubs and bootcamps."
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {featured.map((item) => (
          <li key={item.slug}>
            <FeaturedCard item={item} />
          </li>
        ))}
      </ul>

      {more.length > 0 ? (
        <div className="mt-14">
          <h3 className="eyebrow">
            More projects
          </h3>
          <ul className="mt-4 border-t">
            {more.map((item) => (
              <li key={item.href} className="border-b">
                <Link
                  href={item.href}
                  className="group grid gap-1 py-4 transition-colors sm:grid-cols-[minmax(0,14rem)_1fr_auto] sm:items-baseline sm:gap-6"
                >
                  <span className="font-medium tracking-tight group-hover:underline group-hover:underline-offset-4">
                    {item.title}
                  </span>
                  <span className="text-sm text-muted-foreground">{item.tagline}</span>
                  <span className="flex items-center gap-2 font-mono text-xs text-subtle-foreground">
                    {item.period}
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
