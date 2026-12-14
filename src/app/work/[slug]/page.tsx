import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyView } from "@/components/case-study/case-study-view";
import { experience, getAdjacent, getExperience } from "@/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return experience.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getExperience(slug);
  if (!item) return {};
  return {
    title: `${item.title} · ${item.role}`,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}/` },
    openGraph: { url: `/work/${item.slug}/`, title: item.title, description: item.summary },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getExperience(slug);
  if (!item) notFound();

  const { previous, next } = getAdjacent(experience, slug);

  return (
    <CaseStudyView
      item={item}
      back={{ label: "All experience", href: "/#work" }}
      previous={previous}
      next={next}
    />
  );
}
