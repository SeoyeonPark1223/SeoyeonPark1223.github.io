import type { Activity, Certificate } from "./types";

export const activities: Activity[] = [
  {
    title: "CEOS IT Startup Club, Backend Track",
    period: "Mar – Aug 2025",
    highlight: ["10-Person Team", "Backend Lead", "Outstanding Team · Promising Student Start-up Team 300+"],
    text: [
      "Backend lead at Influy, an e-commerce platform for Instagram sellers with AI-based customer Q&A categorization.",
      "2025 학생창업유망팀 300+ 경진대회 우수팀",
    ],
    href: "/projects/influy/",
  },
  {
    title: "LG Aimers Hackathon (LG Aimers / Data Intelligence)",
    period: "Jan – Feb 2025",
    highlight: ["4-Person Team", "Top 5.2% · 41st of 794 teams"],
    text: "Built binary classification model for Fertility Treatment Outcome Prediction through systematic feature engineering, Bayesian hyperparameter optimization, and weighted ensemble of LGBM + CatBoost + Neural Network",
  },
  {
    title: "UMC IT Development Club",
    period: "Sep 2024 – Feb 2025",
    highlight: ["13-Person Team", "Excellence Award · 2nd of 69 teams"],
    text: "Backend developer at MemeSphere, a memecoin dashboard and community platform.",
  },
  {
    title: "NIPA-Google ML Bootcamp",
    period: "Oct – Dec 2024",
    highlight: "4-Person Team",
    text: "Designed and implemented Silver Assistant, a real-time emergency detection system powered by a multimodal signal detection model.",
    href: "/projects/silver-assistant/",
  },
  {
    title: "Google for Developers ML Bootcamp",
    period: "Jul – Oct 2024",
    highlight: "Deep Learning Specialization",
    text: [
      "Completed the Deep Learning Specialization on Coursera.",
      "Built Gen Z Slang Generator, a chatbot that creates new Gen Z slang from user-provided context, using a Gemma 2 model fine-tuned with LoRA on a rich dataset of popular slang terms and acronyms.",
    ],
  },
];

/** Listed under Activities & honors. Each inner list is a group, separated by a gap. */
export const certificateGroups: Certificate[][] = [
  [
    { name: "SQLD", issuer: "KDATA", date: "Dec 2025" },
    { name: "Engineer Information Processing (정보처리기사)", issuer: "HRDK", date: "Sep 2025" },
  ],
  [
    { name: "Deep Learning Specialization", issuer: "Coursera", date: "Aug 2024" },
    { name: "Microsoft Certified: Azure AI Fundamentals", issuer: "Microsoft", date: "Jan 2023" },
  ],
  [
    { name: "TOEIC 980", issuer: "ETS", date: "Jul 2025" },
    { name: "OPIc IH", issuer: "ACTFL", date: "Jul 2025" },
  ],
];
