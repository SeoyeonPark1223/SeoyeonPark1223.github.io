import type { Hobby, SkillGroup, SpokenLanguage } from "./types";

export const skills: SkillGroup[] = [
  { group: "Languages", items: ["Python", "Java", "C/C++", "JavaScript", "TypeScript"] },
  {
    group: "Frontend & Backend",
    items: ["React", "Next.js", "FastAPI", "Spring", "MySQL", "PostgreSQL", "Redis"],
  },
  {
    group: "Cloud & Infra",
    items: ["OpenShift", "Apache Airflow", "Kubernetes", "AWS", "Docker", "GitHub Actions CI/CD"],
  },
  { group: "LLM Systems", items: ["LangGraph", "MCP", "RAG / GraphRAG", "LLM Evaluation"] },
  {
    group: "Tools",
    items: ["GitHub", "GitLab", "IntelliJ IDEA", "VS Code", "Claude Code", "Kiro", "Codex"],
  },
];

export const languages: SpokenLanguage[] = [
  { name: "Korean", level: "Native" },
  { name: "English", level: "TOEIC 980 · OPIc IH" },
];

/** The "Outside work" row, last in the Skills section. */
export const outsideWork: Hobby[] = [
  { label: "Playing tennis", icon: "tennis" },
  { label: "Watching films", icon: "film" },
  { label: "Eating fruit", icon: "fruit" },
];
