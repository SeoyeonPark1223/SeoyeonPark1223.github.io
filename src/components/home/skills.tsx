import { Cherry, Clapperboard, TennisBall } from "lucide-react";

import { Section, type HomeSectionProps } from "@/components/section";
import { TagList } from "@/components/tag-list";
import { languages, outsideWork, skills } from "@/content";

const outsideWorkIcons = { tennis: TennisBall, film: Clapperboard, fruit: Cherry };

const rowClass = "grid gap-2 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4";
const labelClass = "pt-0.5 text-sm text-muted-foreground";

export function Skills({ index }: HomeSectionProps) {
  return (
    <Section id="skills" index={index} eyebrow="Skills" title="Skills">
      <dl className="divide-y border-y">
        {skills.map((row) => (
          <div key={row.group} className={rowClass}>
            <dt className={labelClass}>{row.group}</dt>
            <dd>
              <TagList items={row.items} />
            </dd>
          </div>
        ))}
        <div className={rowClass}>
          <dt className={labelClass}>Spoken languages</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-6 gap-y-1.5 pt-0.5 text-sm">
              {languages.map((item) => (
                <li key={item.name}>
                  {item.name}
                  <span className="text-muted-foreground"> · {item.level}</span>
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div className={rowClass}>
          <dt className={labelClass}>Outside work</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-6 gap-y-1.5 pt-0.5 text-sm">
              {outsideWork.map((item) => {
                const Icon = outsideWorkIcons[item.icon];
                return (
                  <li key={item.label} className="inline-flex items-center gap-1.5">
                    <Icon aria-hidden="true" className="size-3.5 text-muted-foreground" />
                    {item.label}
                  </li>
                );
              })}
            </ul>
          </dd>
        </div>
      </dl>
    </Section>
  );
}
