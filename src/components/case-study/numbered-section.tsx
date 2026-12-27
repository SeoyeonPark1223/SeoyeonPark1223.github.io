import { BlockView } from "@/components/case-study/blocks";
import type { Block } from "@/content";
import { slugify } from "@/lib/slugify";

type Props = {
  /** 1-based position on the page, shown as "01". */
  number: number;
  title: string;
  blocks: Block[];
  /** Shown between the title and the blocks. */
  meta?: React.ReactNode;
};

/** One numbered section of a detail page. */
export function NumberedSection({ number, title, blocks, meta }: Props) {
  return (
    <section id={slugify(title)} className="mt-12 scroll-mt-24 first:mt-0">
      <h2 className="flex gap-3 text-xl font-semibold tracking-tight text-balance">
        <span className="pt-1.5 font-mono text-xs font-normal text-subtle-foreground">
          {String(number).padStart(2, "0")}
        </span>
        {title}
      </h2>
      {meta}
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-foreground/85">
        {blocks.map((block, index) => (
          <BlockView key={index} block={block} />
        ))}
      </div>
    </section>
  );
}
