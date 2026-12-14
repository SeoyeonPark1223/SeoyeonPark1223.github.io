import { BulletList } from "@/components/bullet-list";
import { AdjacentLink } from "@/components/case-study/adjacent-link";
import { BlockView, FigureView } from "@/components/case-study/blocks";
import { CaseStudyHeader } from "@/components/case-study/case-study-header";
import { MetricGrid } from "@/components/case-study/metric-grid";
import type { CaseStudy } from "@/content";
import { slugify } from "@/lib/slugify";

type Props = {
  item: CaseStudy;
  back: { label: string; href: string };
  previous?: CaseStudy;
  next?: CaseStudy;
};

/** A work or project detail page: header, optional callout and lead image, numbered sections. */
export function CaseStudyView({ item, back, previous, next }: Props) {
  const { context, leadFigure } = item;

  return (
    <article>
      <CaseStudyHeader item={item} back={back} />

      <div className="container-page pt-8 pb-12 sm:pt-10 sm:pb-16">
        {item.metrics?.length ? <MetricGrid items={item.metrics} className="mb-14" /> : null}

        <div className="max-w-3xl">
          {context ? (
            <div className="rounded-lg border bg-background-subtle p-4 text-[15px] leading-relaxed">
              {Array.isArray(context.text) ? (
                <>
                  <p className="meta-label">{context.label}</p>
                  <BulletList items={context.text} className="mt-2 space-y-1.5" />
                </>
              ) : (
                <>
                  <span className="meta-label mr-2">{context.label}</span>
                  {context.text}
                </>
              )}
            </div>
          ) : null}
          {leadFigure ? (
            <div className={context ? "mt-6" : undefined}>
              <FigureView figure={leadFigure} />
            </div>
          ) : null}

          {item.sections.map((section, index) => (
            <section
              key={section.title}
              id={slugify(section.title)}
              className="mt-12 scroll-mt-24 first:mt-0"
            >
              <h2 className="flex gap-3 text-xl font-semibold tracking-tight text-balance">
                <span className="pt-1.5 font-mono text-xs font-normal text-subtle-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-foreground/85">
                {section.blocks.map((block, blockIndex) => (
                  <BlockView key={blockIndex} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {previous || next ? (
          <nav aria-label="More case studies" className="mt-20 grid gap-3 border-t pt-10 sm:grid-cols-2">
            {previous ? <AdjacentLink item={previous} direction="previous" /> : null}
            {next ? <AdjacentLink item={next} direction="next" /> : null}
          </nav>
        ) : null}
      </div>
    </article>
  );
}
