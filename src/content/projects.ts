import { z } from "zod";

const ProjectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  subtitle: z.string(),
  year: z.string(),
  status: z.enum(["shipped", "in-progress", "research", "archived"]),
  featured: z.boolean().default(false),
  role: z.string(),
  domain: z.array(z.string()),
  stack: z.array(z.string()),
  metrics: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
      }),
    )
    .optional(),
  summary: z.string(),
  // Long-form case study in Markdown. Add new projects by appending here.
  caseStudy: z.string(),
  links: z
    .array(
      z.object({
        label: z.string(),
        href: z.string().url(),
      }),
    )
    .optional(),
});

export type Project = z.infer<typeof ProjectSchema>;

export const projects: Project[] = z.array(ProjectSchema).parse([
  {
    slug: "hrms-automation",
    title: "HRMS Automation Platform",
    subtitle:
      "A secure, self-hosted HR operating system with human-governed AI recruitment, payroll, employee lifecycle workflows, analytics and privacy controls.",
    year: "2026",
    status: "in-progress",
    featured: true,
    role: "Full-stack & AI engineer",
    domain: ["Enterprise Software", "AI Automation", "Security", "HR Technology"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL 16",
      "Tailwind CSS",
      "OpenRouter",
      "Microsoft Graph",
      "Resend",
      "Docker",
      "Vitest",
      "Zod",
    ],
    metrics: [
      { label: "Automated tests", value: "57" },
      { label: "Test files", value: "19" },
      { label: "Sensitive-data encryption", value: "AES-256" },
    ],
    summary:
      "Designed and built a self-hosted HRMS spanning recruitment, employee lifecycle, attendance, leave, payroll, performance, learning and executive analytics. The system combines durable workflow automation with mandatory human decisions, server-enforced authorization, encrypted sensitive data and auditable governance.",
    caseStudy: `## The problem

HR operations are usually fragmented across spreadsheets, disconnected portals and manual approval chains. Recruitment data is especially sensitive, while payroll, attendance and employee records demand strict consistency and traceability. Adding AI creates another risk: automation must assist decisions without silently becoming the decision-maker.

## What I built

I designed a self-hosted Human Resource Management System covering the complete employee lifecycle:

- Recruitment requisitions, sourcing, candidate intake and résumé deduplication
- Employee records, onboarding, offboarding and self-service
- Atomic attendance, leave balances and transactional approvals
- Effective-dated compensation, versioned payroll calculations and immutable payslips
- Role administration, privacy retention, audit history and executive analytics
- Durable queues for recruitment processing, notifications and external integrations

Each customer deployment uses an isolated PostgreSQL database and encryption key. Shared-database multi-customer tenancy is deliberately excluded to keep the security boundary explicit.

## Human-governed AI recruitment

The recruitment pipeline automates repeatable processing without autonomously selecting or hiring candidates.

An approved requisition moves through sourcing and candidate intake before mandatory HR résumé review. AI screening runs only after HR selects the CV. A qualifying score advances to mandatory HOD review rather than scheduling an interview automatically. Offer approval and background verification remain human-controlled.

The model returns structured scoring, strengths, gaps and experience estimates through OpenRouter. If the provider is unavailable, a deterministic local continuity fallback preserves workflow availability. Either result remains reviewable and overridable.

## Reliability architecture

Recruitment automation runs as a separate worker backed by PostgreSQL queues and an outbox. Advisory locks prevent concurrent workers and close candidate-deduplication races. Stuck jobs are recovered, failed work is retried, and every run records its status, counts, errors and summary.

Interview scheduling integrates with Microsoft Graph and Teams. When Graph is unavailable, the system generates portable ICS invitations and delivers them through Resend.

## Security and privacy

Authorization is enforced on the server with role- and object-level checks; hidden navigation is never treated as a security boundary. Database-backed sessions support revocation, durable throttling, account lockout and mandatory password changes.

Candidate résumés, compensation and sensitive employee fields are encrypted using AES-256-GCM with versioned ciphertext and authenticated context. The system also provides access audit events, retention-driven pseudonymization and database-level protection against physical employee deletion.

## Payroll correctness

Payroll uses effective-dated compensation history and versioned server-side calculations. Runs are idempotent and locked, with unpaid-leave proration, approval workflow and immutable payslips. Legal and statutory rules remain configurable and explicitly require validation by qualified payroll owners before real processing.

## Verification

The current hardening suite passes **57 automated tests across 19 test files**. Coverage includes workflow behavior, authorization, payroll, recruitment reliability and security-sensitive paths. The production checklist also requires environment-specific penetration, load, backup-restore, payroll acceptance and provider-contract testing.

## What this project demonstrates

This is less about assembling HR screens and more about engineering boundaries: where automation stops, where humans must decide, how sensitive state is protected, and how business workflows remain correct when providers, workers or users fail in unexpected ways.
`,
  },
  {
    slug: "reliance-llm-optimisation",
    title: "Production LLM Optimisation @ Reliance Infrastructure",
    subtitle:
      "Re-architected the context and memory pipeline of a Internal AI to restore cost efficient behaviour. Built login & admin dashboard for internal AI project.",
    year: "2026",
    status: "shipped",
    featured: true,
    role: "AI Team Intern",
    domain: ["AI/ML", "LLM Systems", "Production", "Admin Dashboard"],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "node.js",
      "Gsap",
      "Python",
      "Claude API",
      "Vanilla JS",
      "React",
      "WebSockets",
      "JSON",
    ],
    metrics: [
      { label: "Token spend", value: "Restored" },
      { label: "Multi-user", value: "Isolated sessions" },
      { label: "Environment", value: "Production" },
    ],
    summary:
      "Production case study from my internship: traced excessive token consumption to inefficient context accumulation, re-architected the session and memory-retrieval pipeline, deployed a concurrent multi-user session architecture inside a single Django instance, and built a login & admin dashboard for the internal AI project.",
    caseStudy: `## The problem

The internal AI application was burning through tokens on routine queries. The cost curve had decoupled from usage something in the pipeline was forcing the model to chew on far more context than the user's actual question needed.

## What I found

The session was accumulating context indiscriminately. Every turn appended to a growing buffer, and the long-term memory retrieval layer was fetching loosely scoped chunks. The model was being handed huge, redundant contexts for short questions.

## The fix

- Re-engineered the **context-building** logic so each turn ships only the slice the model actually needs.
- Rewrote the **long-term memory read pipeline** with tighter scoping rules.
- Introduced a **multi-user session architecture** that isolates per-user state inside a single Django application instance — solving a parallel correctness bug where users could see each other's context shadowing.
- Built a **login & admin dashboard** for the internal AI project, enabling secure access control and administrative oversight.

## Outcome

Cost-efficient model behaviour was restored without degrading response quality. The session architecture unblocked concurrent users on the same deployment. Admin dashboard provides secure management interface for internal operations.

## What I took from this

State management is the same problem on the back-end and the front-end. Whether you're scoping LLM context, isolating React component state, building auth systems, or fan-ing out a WebSocket stream, the discipline is the same: be explicit about what data flows where, and prune ruthlessly.
`,
  },
  {
    slug: "support-ticket-env",
    title: "Customer Support Ticket Resolution Environment",
    subtitle:
      "Real-world OpenEnv environment where AI agents triage and resolve support tickets using reinforcement learning.",
    year: "2026",
    status: "shipped",
    featured: true,
    role: "AI/ML Engineer",
    domain: ["AI/ML", "Reinforcement Learning", "Enterprise Workflows"],
    stack: ["Python", "FastAPI", "OpenEnv", "HuggingFace TRL", "Qwen", "Gradio", "Docker"],
    metrics: [
      { label: "Task 1 Improvement", value: "+49%" },
      { label: "Task 2 Improvement", value: "+300%" },
      { label: "Overall Improvement", value: "+96%" },
    ],
    summary:
      "Built a production-ready RL environment for customer support ticket triage using OpenEnv. Trained an agent using 2-stage fine-tuning (SFT → GRPO) on Qwen2.5 to classify tickets, select actions, and resolve multi-ticket queues with significant performance gains.",
    caseStudy: `## The problem

Customer support triage is one of the most common real-world tasks for Humans and now for AI agents in enterprise settings. Every company providing service handles thousands of tickets daily. Getting the classification wrong routes the ticket to the wrong team. Choosing the wrong action has direct business impact. Building an RL environment to train agents on this challenge required realistic tool interaction, dynamic state management, and reward structures that resist shortcuts.

## What I built

A real-world [OpenEnv](https://github.com/meta-pytorch/OpenEnv) environment where an AI agent acts as a customer support executive:

- **Live FastAPI backend** — stateful environment with ticket queue management and persistent state
- **Multi-step tasks** — Task 1 (classification), Task 2 (classification + action), Task 3 (full ticket queue resolution)
- **Reward function** — 0.20 classification + 0.40 action + 0.25 reply quality + 0.15 efficiency bonus for Task 3
- **Anti-exploit design** — -0.05 penalty per step over 10 steps to prevent infinite loops
- **Interactive Gradio UI** — playground at \`/playground\` for human evaluation and debugging
- **Comprehensive testing suite** — with baseline measurements using GPT-4o-mini

## Architecture

The environment exposes a \`SupportAction\` Pydantic API with action types (classify, reply, escalate, close) and category constraints (billing, technical, account, general, refund). Each episode tracks ticket state, classification history, step count, and cumulative reward. The observation space includes ticket text, current category, resolution status, and human-readable feedback.

## Training & Results

Fine-tuned \`Qwen2.5-0.5B-Instruct\` using **2-stage training** (SFT pre-training → GRPO) via HuggingFace TRL over **700+ steps**:

| Task | Before GRPO | After GRPO | Improvement |
|------|-------------|-----------|-------------|
| Task 1 - Classification | 0.67 | 1.00 | +49% 🚀 |
| Task 2 - Action Selection | 0.12 | 0.48 | +300% 🚀 |
| Task 3 - Full Resolution | 0.08 | 0.23 | +187% 🚀 |
| **Overall** | **0.29** | **0.57** | **+96% 🚀** |

GPT-4o-mini baseline: 0.87 (Task 1), 0.71 (Task 2), 0.58 (Task 3), 0.72 (Overall).

## Why this matters

This project demonstrates:
- Real interaction with a live API, not a simulation
- No shortcut exploitation — reward penalties force genuine reasoning
- Persistent world state tracking across multi-step trajectories
- Enterprise workflow complexity with real business rules
- Reproducible training results with strong agent improvement

`,
    links: [
      {
        label: "HuggingFace Space",
        href: "https://huggingface.co/spaces/AlgoCore/support-ticket-env",
      },
      { label: "GitHub", href: "https://github.com/TryingHardToBeDeveloper/support-ticket-env" },
    ],
  },
  {
    slug: "ai-interview-tracker",
    title: "AI-Based Interview Tracking System",
    subtitle:
      "Real-time AI model analysis pipeline scoring candidate engagement and confidence from facial expression with help of live audio & video.",
    year: "2024",
    status: "shipped",
    featured: true,
    role: "Solo full-stack & ML engineer",
    domain: ["AI/ML", "NLP", "Computer Vision", "Real-time Systems"],
    stack: ["Python", "Django", "WebSockets", "librosa", "OpenCV", "NLP", "JavaScript", "REST API"],
    metrics: [
      { label: "Classification accuracy", value: "80%" },
      { label: "Latency", value: "Real-time" },
      { label: "Deployment", value: "Local" },
    ],
    summary:
      "End-to-end real-time interview analysis system using NLP and ML on live audio and video streams. Designed the WebSocket data pipeline, the Django REST backend, the audio feature engineering with librosa, and the front-end dashboard that consumes the live stream.",
    caseStudy: `## Context

Hiring teams need objective signals on candidate engagement and confidence that go beyond gut feel. I wanted to test how far open-source NLP and audio feature engineering could go on a Limited developers without sending candidate(user) data to a closed model API.

## What I built

A full-stack web application with:

- Captures live audio and video from the candidate's browser
- Streams analysis data over WebSockets between a Django REST back-end and a JavaScript front-end
- Runs NLP sentiment and content analysis on transcripts
- Extracts tone, pitch and prosodic features with librosa
- Uses OpenCV for face-presence and engagement cues
- Renders results as a live, responsive analyst dashboard

## Architecture

The browser captures media and ships frames to Django over a WebSocket channel. The server fans the stream out to two pipelines audio (librosa + custom sentiment scoring) and vision (OpenCV) then merges signals into a single confidence/engagement score that streams back to the dashboard with sub-second latency.

The front-end was structured to handle continuous async data flow, transitioning component state as live results arrived equivalent to the state-management challenges of any modern React/TypeScript real-time app, just written in vanilla JS to keep the surface area minimal.

## Results

- **80%** classification accuracy on local deployment, reached through iterative model tuning and audio feature engineering
- Stable WebSocket session handling across long interview sessions
- Clean separation between capture, analysis, and presentation — each layer is independently swappable

## What I'd do next

Replace handcrafted scoring with a small fine-tuned model on a real interview dataset

Ship as a hosted SaaS.
`,
  },
  {
    slug: "gamification-field-study",
    title: "Gamification in IT/CS Education — Field Study",
    subtitle:
      "Structured UX research on how gamified interfaces affect engagement in degree-level computer science programs.",
    year: "2024",
    status: "research",
    featured: false,
    role: "Researcher",
    domain: ["UX Research", "Education"],
    stack: ["Field research", "Qualitative analysis"],
    summary:
      "Evaluated learner engagement patterns and UX effectiveness of gamified interfaces in educational platforms; produced formal curriculum recommendations grounded in observed behaviour.",
    caseStudy: `## Why

This was just another college assignment I had to do, but I used it to look into a claim I was skeptical of: that gamification reliably improves learning outcomes, specifically in degree-level IT and computer science contexts, where the audience is technically literate and harder to win over with surface-level mechanics.

## Method

I conducted in-person reviews with students and teachers to structurally observe engagement patterns across gamified educational platforms. I coded behavioral signals against feedback loops, reward density, and progression structures.

## Findings

Gamification works when the material already has clear incremental progress and fast feedback. It backfires when used to paper over weak pedagogy degree-level CS learners disengage fast from anything that feels like reward theatre.

## Output

Formal recommendations for curriculum design: where to add game-like progression, where to leave the material alone, and what feedback density tends to sustain engagement over a semester rather than a session.
`,
  },
]);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
