import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { BulletList } from "@/components/bullet-list";
import { Section, type HomeSectionProps } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { activities, certificateGroups } from "@/content";

export function Activities({ index }: HomeSectionProps) {
  return (
    <Section id="activities" index={index} eyebrow="Activities" title="Activities & honors">
      <div className="max-w-3xl space-y-14">
        <ol className="relative space-y-8 border-l pl-6">
          {activities.map((item) => (
            <li key={item.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[calc(1.5rem+3.5px)] size-[7px] rounded-full border border-border-strong bg-background"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <p className="font-medium tracking-tight">{item.title}</p>
                <p className="shrink-0 font-mono text-xs text-subtle-foreground">{item.period}</p>
              </div>
              {item.highlight ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[item.highlight].flat().map((label) => (
                    <Badge
                      key={label}
                      variant="inverted"
                      size="sm"
                      className="h-auto min-h-5 py-0.5 text-left whitespace-normal"
                    >
                      {label}
                    </Badge>
                  ))}
                </div>
              ) : null}
              {Array.isArray(item.text) ? (
                <BulletList
                  items={item.text}
                  className="mt-2 space-y-1.5"
                  itemClassName="text-sm leading-relaxed text-muted-foreground"
                />
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">{item.text}</p>
              )}
              {item.href ? (
                <Link
                  href={item.href}
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium hover:underline hover:underline-offset-4"
                >
                  View project
                  <ArrowUpRight className="size-3.5" />
                </Link>
              ) : null}
            </li>
          ))}
        </ol>

        <div>
          <h3 className="eyebrow">
            Certificates
          </h3>
          <div className="mt-4 space-y-5">
            {certificateGroups.map((group) => (
              <ul key={group[0].name} className="divide-y border-y">
                {group.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-1 py-3.5 text-sm sm:flex-row sm:justify-between sm:gap-6"
                  >
                    <span>
                      {item.name}
                      <span className="text-muted-foreground"> · {item.issuer}</span>
                    </span>
                    <span className="font-mono text-xs text-subtle-foreground sm:pt-0.5">{item.date}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
