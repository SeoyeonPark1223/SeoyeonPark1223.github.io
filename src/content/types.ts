/**
 * Content model for the site. Pages never hard-code copy: they render
 * these shapes, so adding a project or editing a bullet only touches
 * files in `src/content/`.
 */

/** A paragraph, or a list of bullet points. */
export type Prose = string | string[];

export type Metric = {
  value: string;
  label: string;
};

export type Figure = {
  /** Path under `public/`, e.g. `/images/projects/foo.png`. */
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

/** A silent screen recording: plays muted and looped while on screen. */
export type Video = {
  /** MP4 path under `public/`. */
  src: string;
  /** Optional still shown before playback, path under `public/`. Defaults to the first frame. */
  poster?: string;
  /** Describes the video for screen readers. */
  label: string;
  width: number;
  height: number;
  caption?: string;
};

/**
 * One block inside a case-study section:
 * - a string is a paragraph
 * - `list` is a bulleted list
 * - `steps` is a labelled sequence such as Problem → Approach → Result
 * - `figure` is an image with an optional caption
 * - `video` is a silent demo recording
 */
export type Block =
  | string
  | { list: string[] }
  | { steps: { label: string; text: string }[] }
  | { figure: Figure }
  | { video: Video };

/** A numbered section of a case study. Images and videos go in as blocks. */
export type Section = {
  title: string;
  blocks: Block[];
};

/** The callout at the top of a case study, e.g. "What it is". */
export type Context = { label: string; text: Prose };

type CaseStudyBase = {
  slug: string;
  /** Company or project name. */
  title: string;
  /** Your role, e.g. "Software Engineer, Intern" or "Solo project". */
  role: string;
  /** Display string, e.g. "Jul 2026 – Present". */
  period: string;
  /** One or two sentences: the page lede and the link-preview description. */
  summary: string;
  context?: Context;
  /** Image shown at the top of the page, under the context callout if there is one. */
  leadFigure?: Figure;
  /** 2–3 outcome-first lines for the home page card. */
  highlights: string[];
  stack: string[];
  metrics?: Metric[];
  sections: Section[];
  team?: string;
  award?: string;
  status?: "In progress";
};

export type Experience = CaseStudyBase & { kind: "experience" };

export type Project = CaseStudyBase & {
  kind: "project";
  /** Short descriptor shown above the title, e.g. "Film discovery agent". */
  tagline: string;
  /** Featured projects get large cards on the home page. */
  featured?: boolean;
};

export type CaseStudy = Experience | Project;

/* Home page sections */

export type SkillGroup = { group: string; items: string[] };

export type SpokenLanguage = { name: string; level: string };

/** `icon` picks the icon in `components/home/skills.tsx`. */
export type Hobby = { label: string; icon: "tennis" | "film" | "fruit" };

/** A course project, shown as one section of its school's page. */
export type CourseProject = {
  /** Course name, e.g. "Data Structures (CS61B)". */
  course: string;
  stack: string[];
  /** Link to the source code, if it is public. */
  repo?: string;
  blocks: Block[];
};

export type School = {
  slug: string;
  school: string;
  degree: string;
  period: string;
  coursework: string[];
  /** Title of the row linking to this page under "More projects". */
  projectsTitle: string;
  /** Project names: the page lede, link-preview description, and "More projects" row. */
  tagline: string;
  projects: CourseProject[];
};

export type Activity = {
  title: string;
  period: string;
  text: Prose;
  /** One badge per entry. */
  highlight?: string | string[];
  /** Internal link, e.g. to the related project page. */
  href?: string;
};

export type Certificate = { name: string; issuer: string; date: string };
