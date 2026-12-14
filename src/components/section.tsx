import { cn } from "@/lib/utils";

/** Props every numbered home-page section receives from `app/page.tsx`. */
export type HomeSectionProps = {
  /** 1-based position on the page, shown in the eyebrow as "01". */
  index: number;
};

type SectionProps = {
  id?: string;
  index?: number;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
};

/** A home-page section: numbered mono eyebrow, title, optional description, content. */
export function Section({ id, index, eyebrow, title, description, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={cn("border-t", className)}>
      <div className="container-page py-16 sm:py-20">
        <header className="mb-10 max-w-2xl">
          <p className="eyebrow">
            {index ? `${String(index).padStart(2, "0")} · ` : null}
            {eyebrow}
          </p>
          <h2
            id={id ? `${id}-title` : undefined}
            className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-pretty text-muted-foreground">{description}</p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
