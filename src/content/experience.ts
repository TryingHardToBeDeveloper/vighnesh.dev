import { z } from "zod";

const ExperienceSchema = z.object({
  id: z.string(),
  role: z.string(),
  company: z.string(),
  type: z.enum(["internship", "full-time", "contract", "freelance"]),
  location: z.string(),
  start: z.string(),
  end: z.string(),
  duration: z.string(),
  summary: z.string(),
  highlights: z.array(z.string()).min(1),
  stack: z.array(z.string()),
  formal: z.boolean().default(false),
});

export type Experience = z.infer<typeof ExperienceSchema>;

export const experience: Experience[] = z.array(ExperienceSchema).parse([
  {
    id: "reliance-ai-intern",
    role: "AI Team Intern",
    company: "Reliance Infrastructure",
    type: "internship",
    location: "Mumbai, India",
    start: "2026",
    end: "2026",
    duration: "6 months",
    formal: true,
    summary:
      "Re-architected a live LLM application's session and memory pipeline to reduce wasteful context usage and support isolated concurrent users.",
    highlights: [
      "Identified that routine queries were consuming excessive token budgets due to poorly scoped context windows; traced root cause to inefficient context accumulation across the session lifecycle.",
      "Re-engineered context building and long-term memory retrieval, restoring cost-efficient production behavior without degrading response quality.",
      "Designed and deployed a multi-user session architecture enabling concurrent, isolated user contexts within a single Python/Django AI application instance.",
      "Built and maintained the JavaScript front-end layer handling real-time WebSocket communication between client and server, managing live data-stream rendering in the browser.",
      "Monitored AI system health across client-side and backend layers in a live environment, ensuring reliability and rapid incident resolution.",
    ],
    stack: [
      "Python",
      "Django",
      "Claude API",
      "WebSockets",
      "Vanilla JS",
      "REST APIs",
      "JSON",
      "Linux/Unix",
    ],
  },
]);
