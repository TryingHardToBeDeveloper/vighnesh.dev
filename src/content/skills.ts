import { z } from "zod";

const SkillSchema = z.object({
  name: z.string(),
  level: z.enum(["learning", "working", "proficient", "expert"]),
});

const SkillGroupSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  skills: z.array(SkillSchema).min(1),
});

export type Skill = z.infer<typeof SkillSchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;

export const skillGroups: SkillGroup[] = z.array(SkillGroupSchema).parse([
  {
    id: "ai-ml",
    title: "AI / ML & NLP",
    summary: "Applied ML, LLM integration, multimodal analysis pipelines.",
    skills: [
      { name: "NLP (NLTK, spaCy)", level: "working" },
      { name: "LLM API Integration", level: "proficient" },
      { name: "Claude API", level: "proficient" },
      { name: "ML Model Integration", level: "working" },
      { name: "librosa (audio)", level: "working" },
      { name: "OpenCV (vision)", level: "working" },
      { name: "Prompt & Context Engineering", level: "proficient" },
    ],
  },
  {
    id: "fullstack",
    title: "Full Stack Engineering",
    summary: "End-to-end web systems, real-time data, session architecture.",
    skills: [
      { name: "Python", level: "proficient" },
      { name: "Django", level: "proficient" },
      { name: "REST APIs", level: "proficient" },
      { name: "WebSockets", level: "proficient" },
      { name: "Express.js", level: "working" },
      { name: "JavaScript (ES6+)", level: "proficient" },
      { name: "TypeScript", level: "learning" },
      { name: "React", level: "learning" },
    ],
  },
  {
    id: "platform",
    title: "Platform, Cloud & DevOps",
    summary: "Shipping, monitoring and operating production systems.",
    skills: [
      { name: "Git & GitHub", level: "proficient" },
      { name: "Linux / Unix CLI", level: "proficient" },
      { name: "Oracle Cloud Infrastructure", level: "working" },
      { name: "AWS fundamentals", level: "working" },
      { name: "Docker", level: "learning" },
      { name: "CI/CD", level: "learning" },
    ],
  },
  {
    id: "data",
    title: "Data & Storage",
    summary: "Modelling, querying and persisting state at scale.",
    skills: [
      { name: "MySQL", level: "working" },
      { name: "JSON session storage", level: "proficient" },
      { name: "Data Structures & Algorithms", level: "working" },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    summary: "",
    skills: [
      { name: "Python", level: "proficient" },
      { name: "JavaScript", level: "proficient" },
      { name: "TypeScript", level: "learning" },
      { name: "Java", level: "working" },
      { name: "C++", level: "working" },
      { name: "C", level: "working" },
      { name: "HTML5 / CSS3", level: "proficient" },
    ],
  },
  {
    id: "foundations",
    title: "CS Foundations",
    summary: "",
    skills: [
      { name: "Operating Systems", level: "working" },
      { name: "Computer Networks", level: "working" },
      { name: "DBMS", level: "working" },
      { name: "Web Development", level: "proficient" },
    ],
  },
]);
