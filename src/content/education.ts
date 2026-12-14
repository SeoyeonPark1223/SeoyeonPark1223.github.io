import type { School } from "./types";

/** Cumulative GPA for the whole degree, shown as its own row under Education. */
export const gpa = { label: "Overall GPA", value: "3.88 / 4.5" };

export const education: School[] = [
  {
    school: "Hongik University",
    degree: "B.S. Computer Engineering",
    period: "Mar 2021 – Aug 2026",
    coursework: [
      "AIML Application Project",
      "Machine Learning",
      "Computer Architecture",
      "Algorithms and Analysis",
      "Software Engineering",
    ],
  },
  {
    school: "University of California, Berkeley",
    degree: "Exchange Student (BISP)",
    period: "Aug 2023 – May 2024",
    coursework: [
      "Database Systems (CS186)",
      "Artificial Intelligence (CS188)",
      "Operating Systems (CS162)",
      "Data Structures (CS61B)",
    ],
  },
];
