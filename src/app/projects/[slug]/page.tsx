import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyView } from "@/components/case-study/case-study-view";
import { getAdjacent, getProject, projects } from "@/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getProject(slug);
  if (!item) return {};
  return {
    title: `${item.title} · ${item.tagline}`,
    description: item.summary,
    alternates: { canonical: `/projects/${item.slug}/` },
    openGraph: { url: `/projects/${item.slug}/`, title: item.title, description: item.summary },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getProject(slug);
  if (!item) notFound();

  const { previous, next } = getAdjacent(projects, slug);

  return (
    <CaseStudyView
      item={item}
      back={{ label: "All projects", href: "/#projects" }}
      previous={previous}
      next={next}
    />
  );
}
