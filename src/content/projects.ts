import type { Project } from "./types";

/**
 * Hey-Lumiere and Gills Dream follow the CV; the older projects carry
 * over content from the previous site. Order here is display order.
 */
export const projects: Project[] = [
  {
    kind: "project",
    slug: "hey-lumiere",
    title: "Hey-Lumiere",
    tagline: "Film discovery agent",
    featured: true,
    status: "In progress",
    role: "Solo Project",
    period: "Oct 2026 – Present",
    summary:
      "A personal film discovery agent chatbot that turns a mood or topic into an Obsidian mind map of relevant films and people.",
    highlights: [
      "GraphRAG over a Postgres film graph, ranked by personalized PageRank",
      "Supervisor and parallel explorer agents in LangGraph, with code-checked evidence",
      "DeepEval harness replaying 50+ golden cases across six areas",
    ],
    stack: [
      "Python",
      "LangGraph",
      "FastMCP",
      "PostgreSQL",
      "FastAPI",
      "Next.js",
      "GraphRAG",
      "DeepEval",
      "Obsidian",
    ],
    sections: [
      {
        title: "Demo",
        blocks: [
          {
            video: {
              src: "/images/projects/lumiere-demo.mp4",
              poster: "/images/projects/lumiere-demo-poster.jpg",
              label: "Hey-Lumiere demo: a mood prompt becomes a mind map of related films and people",
              width: 1920,
              height: 1200,
            },
          },
        ],
      },
      {
        title: "Turned a mood into a query the data can answer, using GraphRAG",
        blocks: [
          {
            list: [
              "Ratings, TMDB credits, keywords and genres live as a graph in Postgres, so every answer can be traced.",
              "A mood is matched to starting films by embedding and text similarity, expanded two hops with recursive SQL, and ranked by personalized PageRank.",
            ],
          },
        ],
      },
      {
        title: "Taught the ranker my taste, then applied bonuses and penalties",
        blocks: [
          {
            list: [
              "My rated films (550+) are grouped into 10+ taste clusters with Leiden community detection, each summarized by an LLM from structured statistics only.",
              "In ranking, starting-point candidates come from the mood alone, and my taste adjusts each score with a bonus or a penalty.",
            ],
          },
        ],
      },
      {
        title: "Split the work across agents with LangGraph",
        blocks: [
          {
            list: [
              "A supervisor agent reads the request and plans two to four branches.",
              "Explorer agents search the graph in parallel, each in its own state, so a failed branch is retried or dropped without corrupting the others.",
              "Candidates then pass a code check that every edge cites a tool-issued evidence ID.",
              "An LLM verifier agent judges what code cannot, such as whether the map fits the mood, and a failed verdict sends back only the weak branches.",
            ],
          },
        ],
      },
      {
        title: "Gave the LLM nothing it could misuse with tool guards",
        blocks: [
          {
            list: [
              "Agents get read-only tools.",
              "Vault writes and watchlist changes go through a separate custom FastMCP server that only deterministic graph nodes can call.",
              "Each service holds only its own keys and database role.",
              "A watchlist add pauses the graph at an interrupt and commits only after a single-use confirmation hash is approved.",
            ],
          },
        ],
      },
      {
        title: "Tested the agent in two layers",
        blocks: [
          {
            list: [
              "A DeepEval harness replays 50+ golden cases across six areas: facts, ambiguous titles, personal ratings, mood, multi-turn, and safety.",
              "Code decides pass or fail, so any unapproved commit, forged credit, or escaped path fails the case.",
              "An LLM judge scores whether an answer fits the mood.",
            ],
          },
        ],
      },
      {
        title: "Deployed it on Google Cloud",
        blocks: [
          {
            list: [
              "The frontend, FastAPI backend, and FastMCP server run as sidecar containers in one Cloud Run service that scales to zero.",
              "Only the frontend is exposed, behind Identity-Aware Proxy.",
            ],
          },
        ],
      },
    ],
  },
  {
    kind: "project",
    slug: "gills-dream",
    title: "Gills Dream",
    tagline: "AI travel planner",
    featured: true,
    role: "Backend and AI Integration Lead",
    team: "Team of 3",
    period: "Feb 2025 – Nov 2025",
    summary:
      "An AI travel planner based on user taste and on places extracted from YouTube Shorts.",
    highlights: [
      "Cut GPU cost by ~85% with event-driven serverless GPU workers",
      "Cut database writes by ~65% by staging extracted places in Redis",
      "Shipped end to end on AWS and released on the App Store",
    ],
    stack: [
      "Java",
      "Spring",
      "FastAPI",
      "Redis",
      "MySQL",
      "AWS",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "RunPod",
      "OpenCV",
    ],
    sections: [
      {
        title: "Product overview",
        blocks: [
          {
            figure: {
              src: "/images/projects/gills-dream-profile.png",
              alt: "Gills Dream App Store screenshots",
              width: 1418,
              height: 738,
              caption: "App Store screenshots",
            },
          },
        ],
      },
      {
        title: "Cut GPU cost by ~85%",
        blocks: [
          {
            steps: [
              {
                label: "Problem",
                text: "OCR runs only when users ask, so a persistent GPU would sit idle.",
              },
              {
                label: "Approach",
                text: "Compared options on cost, scalability, and fit, then deployed the FastAPI OCR service on RunPod Serverless GPU with event-driven workers.",
              },
              { label: "Result", text: "~85% lower GPU cost." },
            ],
          },
        ],
      },
      {
        title: "Cut database writes by ~65%",
        blocks: [
          {
            steps: [
              {
                label: "Problem",
                text: "Extracted places were written to the database immediately and piled up before users finalized a plan.",
              },
              {
                label: "Approach",
                text: "Staged them in Redis and wrote to the database only on finalization.",
              },
              { label: "Result", text: "~65% fewer database writes." },
            ],
          },
        ],
      },
      {
        title: "Shipped it end to end",
        blocks: [
          {
            list: [
              "Built the AWS infrastructure (EC2, VPC, RDS, S3) with Nginx and GitHub Actions CI/CD.",
              "Designed the Spring-to-FastAPI contract and LLM-based travel plan generation.",
              "Implemented Spring Security + OAuth2 social login (Kakao, Apple) with Redis-based JWT session management.",
              "Built the OCR pipeline: YouTube Shorts frame extraction → text recognition.",
              "Released the app on the App Store.",
            ],
          },
        ],
      },
      {
        title: "Architecture",
        blocks: [
          {
            figure: {
              src: "/images/projects/gills-dream-architecture.png",
              alt: "Gills Dream system architecture",
              width: 1976,
              height: 1336,
              caption: "System architecture",
            },
          },
        ],
      },
    ],
  },
  {
    kind: "project",
    slug: "influy",
    title: "Influy",
    tagline: "E-Commerce for Instagram Sellers",
    role: "Backend Lead",
    team: "Team of 10 · CEOS IT Startup Club",
    period: "Mar – Aug 2025",
    award: "Outstanding Team · Promising Student Start-up Team 300+",
    summary:
      "An e-commerce platform for Instagram sellers with AI-based customer Q&A categorization.",
    context: {
      label: "What it is",
      text: "Provide an AI-powered TalkBox for automated customer inquiry classification and product Q&A to address Instagram-based commerce challenges.",
    },
    leadFigure: {
      src: "/images/projects/influy-profile.png",
      alt: "Influy app screens",
      width: 1006,
      height: 514,
      caption: "App screens",
    },
    highlights: [
      "Cut DB queries by ~30% by deferring writes until users finished editing",
      "Led backend meetings and advised on feasibility during planning",
    ],
    stack: [
      "Java",
      "Spring",
      "MySQL",
      "Redis",
      "Docker",
      "AWS",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
    ],
    sections: [
      {
        title: "Deferred writes for AI-generated categories",
        blocks: [
          {
            steps: [
              {
                label: "Problem",
                text: "Categories generated by the LLM API were saved to the database immediately, then re-fetched by the frontend. The synchronous round trip became a bottleneck.",
              },
              {
                label: "Approach",
                text: "Sent the generated categories to the frontend as JSON and deferred persistence until the user finished customizing them.",
              },
              { label: "Result", text: "~30% fewer DB queries and faster responses for users." },
            ],
          },
        ],
      },
      {
        title: "Leading the backend",
        blocks: [
          {
            list: [
              "Served as Backend Lead of a 10-person team, advising on technical feasibility during planning.",
              "Led backend meetings and coordinated sprint-based development.",
              "Built the Spring-based AWS infrastructure and GitHub Actions CI/CD.",
              "Designed the LLM API integration and auto-classification for the AI-powered TalkBox.",
              "Set up Prometheus + Grafana monitoring and ran JMeter load tests.",
            ],
          },
        ],
      },
      {
        title: "Architecture",
        blocks: [
          {
            figure: {
              src: "/images/projects/influy-architecture.png",
              alt: "Influy system architecture",
              width: 1302,
              height: 1046,
              caption: "System architecture",
            },
          },
        ],
      },
    ],
  },
  {
    kind: "project",
    slug: "silver-assistant",
    title: "Silver Assistant",
    tagline: "Multimodal Emergency Detection",
    role: "Planning, Model Training, Backend Development",
    team: "Team of 4 · NIPA-Google ML Bootcamp",
    period: "Oct – Dec 2024",
    summary:
      "A real-time emergency-detection system for the elderly.",
    context: {
      label: "What it is",
      text: [
        "A privacy-first safety service that listens for danger signals, keeping the camera off by default.",
        "When audio-only anomaly detection flags a risk event (a fall or violence), the camera turns on and a multimodal model analyzes the scene.",
      ],
    },
    leadFigure: {
      src: "/images/projects/silver-assistant-flow.png",
      alt: "Silver Assistant service flow",
      width: 2200,
      height: 1160,
      caption: "Service flow",
    },
    highlights: [
      "Fixed 85%+ false violence predictions in multi-person scenes with relational pose features",
      "Middle-fusion multimodal Transformer reaching 99.1% accuracy",
    ],
    stack: ["Python", "TensorFlow", "Transformer", "YOLO", "OpenCV", "FastAPI"],
    sections: [
      {
        title: "Fixed false violence alarms in everyday scenes",
        blocks: [
          {
            steps: [
              {
                label: "Problem",
                text: "Ordinary scenes with two or more people were flagged as violence with 85%+ probability.",
              },
              {
                label: "Root cause",
                text: "Poses were judged one person at a time, without the spatial relationship between people.",
              },
              {
                label: "Approach",
                text: "Extracted multi-person joint coordinates and added relational pose features between people as context.",
              },
              {
                label: "Result",
                text: "Violence false positives in everyday scenes dropped significantly.",
              },
            ],
          },
        ],
      },
      {
        title: "What I built",
        blocks: [
          {
            list: [
              "Designed the privacy-first service flow: audio anomaly detection activates the camera only upon risk.",
              "Collected and preprocessed video datasets for daily-life, fall, and violence scenarios.",
              "Modularized OpenCV frame processing and YOLO person detection into 33-keypoint pose extraction.",
              "Developed a middle-fusion multimodal model (Transformer-based, TensorFlow) reaching 99.1% accuracy.",
            ],
          },
        ],
      },
      {
        title: "Architecture",
        blocks: [
          {
            figure: {
              src: "/images/projects/silver-assistant-architecture.png",
              alt: "Silver Assistant model architecture",
              width: 1530,
              height: 716,
              caption: "Architecture",
            },
          },
        ],
      },
    ],
  },
];
