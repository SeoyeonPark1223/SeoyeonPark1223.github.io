import type { Metric } from "@/content";
import { cn } from "@/lib/utils";

const columns: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
};

/**
 * Bordered grid of figures. `gap-px` over a border-colored background
 * draws the 1px dividers, Geist-style.
 */
export function MetricGrid({ items, className }: { items: Metric[]; className?: string }) {
  return (
    <ul
      className={cn(
        "grid gap-px overflow-hidden rounded-lg border bg-border",
        columns[items.length] ?? "sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.label} className="flex h-full flex-col bg-background p-5">
          <p className="text-2xl font-semibold tracking-tight tabular-nums">{item.value}</p>
          <p className="mt-1.5 text-sm leading-snug text-pretty text-muted-foreground">
            {item.label}
          </p>
        </li>
      ))}
    </ul>
  );
}
