import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section, type HomeSectionProps } from "@/components/section";
import { education, gpa, schoolHref } from "@/content";

export function Education({ index }: HomeSectionProps) {
  return (
    <Section id="education" index={index} eyebrow="Education" title="Education">
      <ul className="divide-y border-y">
        {education.map((item) => (
          <li key={item.school} className="py-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <p className="font-medium tracking-tight">{item.school}</p>
              <p className="shrink-0 font-mono text-xs text-subtle-foreground">{item.period}</p>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{item.degree}</p>
            <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">
              <span className="text-foreground">Coursework: </span>
              {item.coursework.join(", ")}
            </p>
            <Link
              href={schoolHref(item)}
              className="group mt-3 inline-flex items-center gap-1 text-sm font-medium"
            >
              View course projects
              <span className="sr-only"> from {item.school}</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
        <li className="flex items-baseline justify-between gap-6 py-5">
          <p className="font-medium tracking-tight">{gpa.label}</p>
          <p className="font-mono text-sm">{gpa.value}</p>
        </li>
      </ul>
    </Section>
  );
}
