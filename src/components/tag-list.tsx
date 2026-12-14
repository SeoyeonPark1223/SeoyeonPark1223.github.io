import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function TagList({
  items,
  limit,
  className,
}: {
  items: readonly string[];
  limit?: number;
  className?: string;
}) {
  const shown = limit ? items.slice(0, limit) : items;
  const hidden = items.length - shown.length;

  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Technologies">
      {shown.map((item) => (
        <li key={item}>
          <Badge>{item}</Badge>
        </li>
      ))}
      {hidden > 0 ? (
        <li>
          <Badge variant="outline">+{hidden}</Badge>
        </li>
      ) : null}
    </ul>
  );
}
