import { z } from "zod";

const ProfileSchema = z.object({
  name: z.string(),
  shortName: z.string(),
  titles: z.array(z.string()).min(1),
  tagline: z.string(),
  bio: z.string(),
  longBio: z.string(),
  location: z.string(),
  email: z.string().email(),
  availability: z.string(),
  socials: z.array(
    z.object({
      label: z.string(),
      href: z.string().url(),
      handle: z.string(),
    }),
  ),
});

export type Profile = z.infer<typeof ProfileSchema>;

export const profile: Profile = ProfileSchema.parse({
  name: "Vighnesh Devarukhkar",
  shortName: "Vighnesh",
  titles: ["AI/ML Engineer", "Full Stack Developer", "AI Architect", "Software Engineer"],
  tagline:
    "AI/ML engineer building production-ready intelligent systems and full-stack products—from model pipelines to the interfaces people use.",
  bio: "Final-year B.Sc. IT student and AI/ML engineer based in Mumbai. At Reliance Infrastructure, I re-architected a live LLM application's context and memory pipeline to restore cost-efficient behavior, built secure admin and login interfaces, and automated token-usage tracking. I also built a real-time interview analysis system that achieved 80% classification accuracy locally. I work best where model quality, reliable system design, and clear user experience meet.",
  longBio:
    "First year, I didn't care. Coding was just another subject assignments finished the night before, logic half-copied, half-understood, submitted and forgotten. I wasn't bad at it, I just didn't see the point of it.\n\nWhat changed wasn't some big moment. I broke a script, a loop that wouldn't stop and instead of shutting the laptop like I normally would, I stayed up fixing it out of irritation more than interest. Got it working close to 2 a.m. and felt weirdly proud of something so small. I didn't think much of it at the time. But I kept doing that fixing things nobody asked me to fix, building small stuff with no deadline attached. Slowly, \"I have to\" turned into \"let me just see if this works.\"\n\nThat curiosity is what carried me into Reliance Infrastructure, where I got handed a live LLM application quietly burning money on every conversation. I dug through the memory pipeline for two days before I understood why, then spent a weekends rebuilding it. When the costs flattened the following week, I felt the same thing I'd felt over that broken loop a year and half earlier just bigger.\n\nOn my own time, I built a real-time interview analysis system from scratch, no one checking my work, just me deciding it should exist and making it hit 80% accuracy. Most evenings now I'm still in React, TypeScript, reading about deployment patterns.\n\nI'm not going to dress this up as some passion project. I do this because it pays, same as anyone. But somewhere between not caring and staying up too late on purpose, the work started pulling its own weight I started caring about it beyond what it pays. That's the part that surprised me.",
  location: "Mumbai · India",
  email: "vighneshdevarukhkar@gmail.com",
  availability: "Open to AI/ML Engineer, AI Engineer, Full Stack Developer & Data Analyst roles.",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/TryingHardToBeDeveloper",
      handle: "@TryingHardToBeDeveloper",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/vighnesh-devarukhkar-856ab9314",
      handle: "vighnesh-devarukhkar",
    },
    {
      label: "Email",
      href: "mailto:vighneshdevarukhkar@gmail.com",
      handle: "vighneshdevarukhkar@gmail.com",
    },
  ],
});
