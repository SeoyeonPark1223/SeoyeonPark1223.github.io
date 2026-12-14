export const profile = {
  name: "Seoyeon Park",
  role: "AI Software Engineer",
  summary:
    "Generalist software engineer with experience across full-stack development, LLM agent systems, machine learning, and data analysis. Focused on building software that solves users’ real pain points by integrating AI services with a sophisticated, grounded data layer.",
  current: {
    label: "Software Engineer Intern at Boeing (BKETC)",
    href: "/work/boeing/",
  },
  email: "trispark1223@gmail.com",
  links: {
    github: "https://github.com/SeoyeonPark1223",
    linkedin: "https://www.linkedin.com/in/seoyeon-park-tris1223",
  },
  avatar: {
    src: "/images/profile/avatar.jpg",
    alt: "Seoyeon Park",
    width: 160,
    height: 160,
  },
} as const;

/** "How I work": the three strengths from the CV, each with its proof. */
export const principles = [
  {
    title: "End-to-end ownership",
    text: "I take ownership from collecting users’ pain points to delivering a purpose-focused system. After shipping, I keep iterating, improving the product and fixing what users report.",
    proof: "At Nota AI, I managed NP Catalog on my own and received a peer review saying my responses on that service were very helpful and responsive.",
  },
  {
    title: "Generalist",
    text: "I keep the whole system in view, from data and models to the service and the interface people use.",
    proof: "At Boeing, I started with data analysis and ML model training, then built a data ingestion pipeline, stable data plotting, a prediction service, and an AI agent, each from scratch.",
  },
  {
    title: "Evidence over attachment",
    text: "I don’t stick to my first idea. When something can be improved, I adjust the plan for better results.",
    proof: "At Nota AI, I proposed polling all 30+ internal engineers to settle a scoping disagreement with my mentor, and we agreed on the scope based on user needs.",
  },
];
