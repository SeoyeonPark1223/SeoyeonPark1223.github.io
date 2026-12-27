import type { School } from "./types";

/** Cumulative GPA for the whole degree, shown as its own row under Education. */
export const gpa = { label: "Overall GPA", value: "3.88 / 4.5" };

export const education: School[] = [
  {
    slug: "hongik",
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
    projectsTitle: "Hongik coursework",
    tagline: "Bicycle Rental System, DeepCache Paper Reproduction",
    projects: [
      {
        course: "Software Engineering",
        stack: ["C++", "UML", "Object-Oriented Design"],
        repo: "https://github.com/SeoyeonPark1223/Software-Engineering",
        blocks: [
          {
            list: [
              "Analyzed requirements for a bicycle rental system and translated them into use case, analysis class, and communication diagrams that guided its object-oriented design.",
              "Built the system in C++ based on that design, separating boundary, control, and entity classes to support member authentication, bicycle registration, and rentals through file-based input and output.",
            ],
          },
          {
            figure: {
              src: "/images/projects/bicycle-rental-class-diagram.png",
              alt: "Analysis class diagram: seven boundary classes, each paired with a control class, connected to user and bicycle entity classes",
              width: 2400,
              height: 1300,
              caption: "Analysis class diagram: boundary, control, and entity classes",
            },
          },
        ],
      },
      {
        course: "Introduction to Machine Learning",
        stack: ["Python", "TensorFlow", "LSTM"],
        repo: "https://github.com/SeoyeonPark1223/DeepCache",
        blocks: [
          {
            list: [
              "Reproduced core components of the DeepCache paper in Python, building an LSTM Encoder-Decoder with TensorFlow to forecast future content popularity from past request sequences.",
              "Engineered request probability features from SyntheticDataset and MediSynDataset workloads and built an LRU cache simulator for prefetching experiments.",
            ],
          },
          {
            figure: {
              src: "/images/projects/deepcache-learning-curves.png",
              alt: "Training and validation curves over 30 epochs: MSE loss and mean absolute error both drop sharply, then level off",
              width: 1460,
              height: 594,
              caption: "Training and validation loss (MSE) and MAE on SyntheticDataset",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "uc-berkeley",
    school: "University of California, Berkeley",
    degree: "Exchange Student (BISP)",
    period: "Aug 2023 – May 2024",
    coursework: [
      "Database Systems (CS186)",
      "Artificial Intelligence (CS188)",
      "Operating Systems (CS162)",
      "Data Structures (CS61B)",
    ],
    projectsTitle: "UC Berkeley coursework",
    tagline: "Pintos, RookieDB, Pacman/Ghostbusters, BYOW",
    projects: [
      {
        course: "Operating Systems and System Programming (CS162)",
        stack: ["C", "Assembly", "Docker", "Perl"],
        blocks: [
          {
            list: [
              "Configured a Docker-based virtual environment to streamline testing, debugging, and deployment of core functionalities.",
              "Designed and implemented core functionalities from scratch in C and Assembly: user processes, multi-threading based on a priority scheduler, and synchronization with semaphores and locks, unit tested with Perl.",
            ],
          },
        ],
      },
      {
        course: "Introduction to Database Systems (CS186)",
        stack: ["Java", "B+ Tree", "Query Optimization", "Concurrency Control"],
        blocks: [
          {
            list: [
              "Designed and crafted database systems in Java, integrating advanced features such as B+ tree indices, efficient join algorithms, and query optimization.",
              "Enabled concurrent transaction execution through multi-granularity locking and ensured robust data integrity with comprehensive recovery mechanisms.",
            ],
          },
        ],
      },
      {
        course: "Introduction to Artificial Intelligence (CS188)",
        stack: ["Python", "Search", "CSP", "MDP / RL", "Bayesian Networks", "HMM"],
        blocks: [
          {
            list: [
              "Developed and optimized core algorithms for Pacman and Ghostbusters games in Python, utilizing search algorithms, CSPs, and MDP/RL for strategic decision making.",
              "Applied Bayesian Networks and HMMs to model uncertainties and improve behavior prediction, enhancing overall game performance.",
            ],
          },
          {
            video: {
              src: "/images/projects/cs188-pacman.mp4",
              label: "Pacman demo: Pacman eats dots in a maze while avoiding two ghosts",
              width: 1248,
              height: 540,
              caption: "Pacman",
            },
          },
        ],
      },
      {
        course: "Data Structures (CS61B)",
        stack: ["Java", "StdDraw", "Procedural Generation"],
        blocks: [
          {
            list: [
              "Designed and developed pseudo-random world generation and an interactive game with a terminal-based GUI in Java, integrating a Tile Engine for procedural map creation and the StdDraw library for real-time user interaction.",
              "Implemented advanced features such as customizable avatars and win/lose mechanics to enhance gameplay and engagement.",
            ],
          },
          {
            video: {
              src: "/images/projects/cs61b-byow.mp4",
              label: "Game demo: choosing an avatar, entering a seed, then collecting flowers in the generated world until the game is lost",
              width: 1600,
              height: 800,
              caption: "A world generated from a seed: collect flowers, avoid the sand",
            },
          },
        ],
      },
    ],
  },
];
