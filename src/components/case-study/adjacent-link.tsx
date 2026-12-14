import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { caseStudyHref, type CaseStudy } from "@/content";
import { cn } from "@/lib/utils";

export function AdjacentLink({ item, direction }: { item: CaseStudy; direction: "previous" | "next" }) {
  const isNext = direction === "next";
  return (
    <Link
      href={caseStudyHref(item)}
      className={cn(
        "group flex flex-col gap-1 rounded-lg border p-5 transition-colors hover:border-border-strong hover:bg-background-subtle",
        isNext && "items-end text-right sm:col-start-2",
      )}
    >
      <span className="meta-label flex items-center gap-1">
        {isNext ? null : <ArrowLeft className="size-3" />}
        {isNext ? "Next" : "Previous"}
        {isNext ? <ArrowRight className="size-3" /> : null}
      </span>
      <span className="font-medium tracking-tight">{item.title}</span>
    </Link>
  );
}
