import type { Experience } from "./types";

/**
 * Source of truth: SeoyeonPark_FDE_CV.pdf.
 * Keep these at CV level of disclosure: no internal system names,
 * screenshots, or numbers beyond what the CV states.
 */
export const experience: Experience[] = [
  {
    kind: "experience",
    slug: "boeing",
    title: "Boeing (BKETC)",
    role: "Software Engineer, Intern",
    period: "Jul 2026 – Present",
    summary:
      "Revamped the shop-floor dashboard: streaming per-tool retirement prediction, an automated data pipeline, and a LangGraph AI assistant.",
    highlights: [
      "Proposed an ML model that predicts, hole by hole, when a drilling tool should be retired",
      "Migrated the dashboard to React, FastAPI, and FastMCP on OpenShift to stream per-tool risk over SSE",
      "Rebuilt the AI assistant as a LangGraph agent; FAIL cases fell from 23.5% to 10.6%",
    ],
    stack: [
      "Python",
      "React",
      "FastAPI",
      "FastMCP",
      "LangGraph",
      "Apache Airflow",
      "PostgreSQL",
      "MinIO",
      "OpenShift",
      "Kiro",
      "Codex"
    ],
    metrics: [
      { value: "1M+", label: "holes of production and probe records analyzed" },
      { value: "66", label: "golden-set questions across 55 sessions for agent evaluation" },
      { value: "400+", label: "LLM-judge verdicts across A/B tests" },
      { value: "23.5% → 10.6%", label: "FAIL cases after the LangGraph rebuild" },
    ],
    sections: [
      {
        title: "Turned costly burr rework into a tool-retirement prediction",
        blocks: [
          {
            list: [
              "Analyzed production and probe records for 1M+ holes to tackle expensive rework after burr failures, finding that thrust and other signals track a tool's degradation.",
              "Proposed an ML model that predicts, hole by hole, the probability that the tool should be retired.",
              "Designed a prediction service for the shop-floor engineers who would use it, streaming results per tool and flagging each hole's retirement probability by color.",
            ],
          },
        ],
      },
      {
        title: "Migrated the dashboard for better serving",
        blocks: [
          {
            list: [
              "Replaced a Dash/Flask dashboard that tied browser rendering to the backend and could not stream model output over 1M+ rows of hole data.",
              "Migrated it to React, FastAPI, and FastMCP on an OpenShift pod cluster, enabling a prediction service that scores each drilled hole over a trailing window and streams per-tool risk to operators over SSE.",
              "Made a demo video presenting the dashboard's improved and new features to the shop-floor engineers, manager, and product owner.",
            ],
          },
        ],
      },
      {
        title: "Automated the data foundation",
        blocks: [
          {
            list: [
              "Built daily Airflow DAGs on OpenShift that pull production and probe data from the source system into PostgreSQL and MinIO (probe point-cloud GDF files).",
              "Joined each probe profile to its drilling record with a row-level match, producing the merged table behind the dashboard's probe history for shop-floor engineers.",
            ],
          },
        ],
      },
      {
        title: "Made the AI assistant something engineers can trust",
        blocks: [
          {
            list: [
              "Rebuilt the assistant as a LangGraph agent on a self-built MCP server, since engineers can act on its answers.",
              "Required every answer to end in a structured step with cited sources, checked in code against the tool trace.",
              "Made follow-ups reuse earlier results.",
              "Ensured failed runs leave no partial data.",
              "Replaced the per-question time limit with a live, stoppable log of the agent's steps over resumable SSE.",
            ],
          },
        ],
      },
      {
        title: "Measured the agent with LLM evaluation",
        blocks: [
          {
            list: [
              "Built a golden set of 66 questions across 55 sessions, some of them multi-turn, with a judge sub-agent per session grading correctness, required and prohibited facts, tool use, and prompt-rule adherence.",
              "Recomputed every verdict in code.",
              "Ran A/B tests (400+ judgments) showing FAIL cases falling from 23.5% to 10.6% after the move to LangGraph with enforced prompt rules and answer validation.",
            ],
          },
        ],
      },
      {
        title: "Built a feedback loop from real user questions to proposed fixes",
        blocks: [
          {
            list: [
              "A weekly inspection sends the questions users asked the deployed assistant back through the current agent twice, grades both answers against an expectation drafted without seeing them, and tags each issue with a root cause.",
              "Proposed fixes arrive as a merge request for review, with a trace viewer I built showing the evidence behind each verdict.",
            ],
          },
        ],
      },
      
    ],
  },
  {
    kind: "experience",
    slug: "nota-ai",
    title: "Nota AI",
    role: "AI Software Engineer, Intern",
    period: "Nov 2025 – Jun 2026",
    summary:
      "Built and managed internal platforms for the NP team: NP Test System, NP Catalog.",
    highlights: [
      "Built NP Test System platform to support E2E tests for testing before the actual integration",
      "Built NP Catalog platform, which replaced a spreadsheet registry as the SDK's source of supported models and datasets",
      "Designed and presented a 3-pillar test harness for AI-assisted, spec-driven development.",
    ],
    stack: ["Python", "Docker", "FastAPI", "Next.js", "Claude Code", "Spec-driven development", "Harness engineering"],
    metrics: [
      { value: "100+", label: "models the optimization SDK is validated across" },
      { value: "1 week", label: "to ship first version, against a two-month manual estimate" },
      { value: "30+", label: "supported engineers on the NP team with internal platforms" },
      { value: "0", label: "unintended data loss across 60+ live schema migrations" },
    ],
    sections: [
      {
        title: "NP Test System: caught integration failures before integration",
        blocks: [
          {
            list: [
              "Built NP Test System, a self-serve platform where engineers validate the optimization SDK across 100+ models.",
              "Kept every run's artifacts, so flaky on-device results can be reproduced.",
              "Triggered regression tests with a webhook on each module release.",
              "Shipped the first version in one week against a two-month manual estimate; the platform has since expanded to serve multiple purposes.",
            ],
          },
        ],
      },
      {
        title: "NP Catalog: became the SSOT for model and dataset usage",
        blocks: [
          {
            list: [
              "Replaced a spreadsheet-managed model registry with NP Catalog: a dashboard for model status tracking, dataset lineage, and artifact metrics, plus an internal API providing the lists of supported models and datasets.",
              "Split the routers so the dashboard and the API cannot interfere with each other.",
              "Made a frozen contract with the consuming teams for the internal API spec, so the NP SDK can use it as its source of supported models and datasets.",
            ],
          },
        ],
      },
      {
        title: "Closed the “Lazy Path Trap” in AI-assisted development",
        blocks: [
          {
            list: [
              "Coding agents kept passing backend tests while frontend, migration, and network failures surfaced only at integration.",
              "Designed a reusable 3-pillar harness: a two-layer test gate (fast backend tests, then Docker Compose with Playwright and migrations), a reference E2E test with each feature spec, and approval guardrails on destructive database operations.",
              "Kept unintended data loss at zero across 60+ live schema migrations during NP Catalog development; the team has since used the harness as a reference for spec-driven development.",
            ],
          },
        ],
      },
    ],
  },
];
