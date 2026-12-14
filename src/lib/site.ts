import { profile } from "@/content";

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} · ${profile.role}`,
  description: profile.summary,
  url: "https://seoyeonpark1223.github.io",
  nav: [
    { label: "Skills", href: "/#skills" },
    { label: "Education", href: "/#education" },
    { label: "Work", href: "/#work" },
    { label: "Projects", href: "/#projects" },
    { label: "Activities", href: "/#activities" },
  ],
};
