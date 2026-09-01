import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Prose } from "@/components/prose";
import { getPost, posts } from "@/content/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const title = `${post.title} — Vighnesh Devarukhkar`;
  return {
    title,
    description: post.excerpt,
    openGraph: {
      title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${slug}`,
    },
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main id="main" className="pt-32 pb-24 lg:pt-44">
      <article className="mx-auto max-w-3xl px-6 lg:px-10">
        <Link
          href="/#notes"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All notes
        </Link>
        <p className="mt-10 font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
          {post.date} · {post.readingTime}
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
          {post.title}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">{post.excerpt}</p>
        <div className="mt-12">
          <Prose>{post.body}</Prose>
        </div>
      </article>
    </main>
  );
}
