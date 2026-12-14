import { cn } from "@/lib/utils";

/**
 * A list with short dash markers, centered on each item's first line.
 * `itemClassName` sets the text style of every item.
 */
export function BulletList({
  items,
  className,
  itemClassName,
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item) => (
        <li key={item} className={cn("flex gap-3", itemClassName)}>
          <span aria-hidden="true" className="mt-[calc(0.5lh_-_0.5px)] h-px w-3 shrink-0 bg-border-strong" />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}
