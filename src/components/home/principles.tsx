import { Section, type HomeSectionProps } from "@/components/section";
import { principles } from "@/content";

export function Principles({ index }: HomeSectionProps) {
  return (
    <Section id="principles" index={index} eyebrow="How I work" title="How I work">
      <ol className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
        {principles.map((item, i) => (
          <li key={item.title} className="flex flex-col bg-background p-6">
            <p className="font-mono text-xs text-subtle-foreground">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
              {item.text}
            </p>
            <p className="mt-5 border-l-2 pl-3 text-sm leading-relaxed text-pretty">
              {item.proof}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
