import { z } from "zod";

const CertSchema = z.object({
  id: z.string(),
  name: z.string(),
  issuer: z.string(),
  date: z.string().optional(),
  hours: z.number().optional(),
  credentialUrl: z.string().url().optional(),
  description: z.string(),
});

export type Certification = z.infer<typeof CertSchema>;

export const certifications: Certification[] = z.array(CertSchema).parse([
  {
    id: "applied-data-science-python",
    name: "Applied Data Science with Python",
    issuer: "Completed",
    description:
      "Applied data science methodologies using Python — data manipulation, analysis, visualization and practical machine learning workflows.",
  },
  {
    id: "oci-ai-foundations",
    name: "Oracle OCI AI Foundations",
    issuer: "Oracle",
    hours: 11,
    description: "Cloud infrastructure, AI/ML services and cloud-native AI deployment concepts.",
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    issuer: "Structured Course",
    description:
      "Core DSA implementations across C++, Python and Java — arrays, trees, graphs, dynamic programming.",
  },
]);
