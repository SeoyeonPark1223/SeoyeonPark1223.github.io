import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DetailHeader } from "@/components/case-study/detail-header";
import { NumberedSection } from "@/components/case-study/numbered-section";
import { GitHubIcon } from "@/components/icons";
import { TagList } from "@/components/tag-list";
import { education, getSchool, schoolHref, type School } from "@/content";

/** Page lede and link-preview description: the courses shown on the page. */
const courseList = (item: School) => item.projects.map(({ course }) => course).join(", ");

export const dynamicParams = false;

export function generateStaticParams() {
  return education.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getSchool(slug);
  if (!item) return {};
  const description = courseList(item);
  return {
    title: `${item.school} · Course projects`,
    description,
    alternates: { canonical: schoolHref(item) },
    openGraph: { url: schoolHref(item), title: item.school, description },
  };
}

export default async function SchoolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getSchool(slug);
  if (!item) notFound();

  const facts = [
    { label: "Degree", value: item.degree },
    { label: "Period", value: item.period },
  ];

  return (
    <article>
      <DetailHeader
        back={{ label: "Education", href: "/#education" }}
        eyebrow="Course projects"
        title={item.school}
        summary={courseList(item)}
      >
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="meta-label">{fact.label}</dt>
              <dd className="mt-1 text-sm">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </DetailHeader>

      <div className="container-page pt-8 pb-12 sm:pt-10 sm:pb-16">
        <div className="max-w-3xl">
          {item.projects.map((project, index) => (
            <NumberedSection
              key={project.course}
              number={index + 1}
              title={project.course}
              blocks={project.blocks}
              meta={
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <TagList items={project.stack} />
                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline hover:underline-offset-4"
                    >
                      <GitHubIcon className="size-4" />
                      View code
                      <span className="sr-only"> for {project.course}</span>
                    </a>
                  ) : null}
                </div>
              }
            />
          ))}
        </div>
      </div>
    </article>
  );
}
