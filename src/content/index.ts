import { education } from "./education";
import { experience } from "./experience";
import { projects } from "./projects";
import type { CaseStudy, School } from "./types";

export * from "./types";
export { activities, certificateGroups } from "./activities";
export { education, gpa } from "./education";
export { experience } from "./experience";
export { principles, profile } from "./profile";
export { projects } from "./projects";
export { languages, outsideWork, skills } from "./skills";

export const caseStudyHref = (item: CaseStudy) =>
  item.kind === "experience" ? `/work/${item.slug}/` : `/projects/${item.slug}/`;

export const schoolHref = (item: School) => `/education/${item.slug}/`;

export const getSchool = (slug: string) =>
  education.find((item) => item.slug === slug);

export const getExperience = (slug: string) =>
  experience.find((item) => item.slug === slug);

export const getProject = (slug: string) =>
  projects.find((item) => item.slug === slug);

/** Previous/next within the same list, for the footer of a case study. */
export function getAdjacent<T extends CaseStudy>(list: T[], slug: string) {
  const index = list.findIndex((item) => item.slug === slug);
  return {
    previous: index > 0 ? list[index - 1] : undefined,
    next: index >= 0 && index < list.length - 1 ? list[index + 1] : undefined,
  };
}
