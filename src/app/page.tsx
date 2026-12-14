import { Activities } from "@/components/home/activities";
import { Education } from "@/components/home/education";
import { Hero } from "@/components/home/hero";
import { Principles } from "@/components/home/principles";
import { Projects } from "@/components/home/projects";
import { Skills } from "@/components/home/skills";
import { Work } from "@/components/home/work";

/** Home-page sections, top to bottom. Reorder here; eyebrow numbers follow. */
const sections = [
  Principles,
  Skills,
  Education,
  Work,
  Projects,
  Activities,
];

export default function HomePage() {
  return (
    <>
      <Hero />
      {sections.map((SectionComponent, i) => (
        <SectionComponent key={i} index={i + 1} />
      ))}
    </>
  );
}
