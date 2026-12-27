import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = {
  back: { label: string; href: string };
  eyebrow: string;
  title: string;
  summary: string;
  /** Badges and facts shown under the summary. */
  children?: React.ReactNode;
};

/** The top of every detail page: back link, eyebrow, title, and lede on a dot grid. */
export function DetailHeader({ back, eyebrow, title, summary, children }: Props) {
  return (
    <header className="relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]"
      />
      <div className="container-page relative pt-10 pb-8 sm:pb-10">
        <Link
          href={back.href}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          {back.label}
        </Link>

        <p className="meta-label mt-10">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {summary}
        </p>
        {children}
      </div>
    </header>
  );
}
