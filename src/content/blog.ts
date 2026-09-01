import { z } from "zod";

const PostSchema = z.object({
  slug: z.string(),
  title: z.string(),
  excerpt: z.string(),
  date: z.string(),
  readingTime: z.string(),
  tags: z.array(z.string()),
  body: z.string(),
});

export type Post = z.infer<typeof PostSchema>;

// Add new posts by appending here. The schema enforces the shape at build time.
export const posts: Post[] = z.array(PostSchema).parse([]);

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
