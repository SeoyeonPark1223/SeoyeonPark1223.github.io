import Image from "next/image";

import { BulletList } from "@/components/bullet-list";
import { DemoVideo } from "@/components/case-study/demo-video";
import type { Block, Figure } from "@/content";
import { cn } from "@/lib/utils";

/** Bordered frame with an optional caption, shared by images and videos. */
function MediaFrame({
  caption,
  className,
  children,
}: {
  caption?: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-2">
      <div className={cn("overflow-hidden rounded-lg border", className)}>{children}</div>
      {caption ? (
        <figcaption className="mt-2 text-center text-xs text-muted-foreground">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function FigureView({ figure }: { figure: Figure }) {
  return (
    <MediaFrame caption={figure.caption} className="bg-white">
      <Image
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        sizes="(min-width: 768px) 48rem, 100vw"
        className="h-auto w-full"
      />
    </MediaFrame>
  );
}

export function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") {
    return <p className="text-pretty">{block}</p>;
  }

  if ("list" in block) {
    return <BulletList items={block.list} className="space-y-2.5" />;
  }

  if ("steps" in block) {
    return (
      <dl className="divide-y overflow-hidden rounded-lg border">
        {block.steps.map((step) => (
          <div key={step.label} className="grid gap-1 bg-background p-4 sm:grid-cols-[5rem_1fr] sm:gap-3">
            <dt className="meta-label sm:pt-1">{step.label}</dt>
            <dd className="text-pretty">{step.text}</dd>
          </div>
        ))}
      </dl>
    );
  }

  if ("video" in block) {
    return (
      <MediaFrame caption={block.video.caption} className="bg-black">
        <DemoVideo video={block.video} />
      </MediaFrame>
    );
  }

  return <FigureView figure={block.figure} />;
}
