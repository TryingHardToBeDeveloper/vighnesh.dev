import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Prose } from "@/components/prose";
import { getProject, projects } from "@/content/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Vighnesh Devarukhkar`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      url: `/projects/${slug}`,
    },
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main" className={`case-page case-theme-${index % 3}`}>
      <article>
        <header className="case-hero">
          <div className="case-topline">
            <Link href="/#work">← ALL WORK</Link>
            <span>CASE STUDY / 0{index + 1}</span>
            <span>{project.year}</span>
          </div>
          <div className="case-title-row">
            <div>
              <p>
                {project.role} / {project.status}
              </p>
              <h1>{project.title}</h1>
            </div>
            <p>{project.subtitle}</p>
          </div>
          <div className="case-visual">
            <div className="case-grid" />
            <span className="case-watermark">{project.domain[0]}</span>
            <div className="case-system" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className="case-scroll">SCROLL TO DISSECT ↓</span>
          </div>
        </header>

        <section className="case-facts">
          <div>
            <small>DOMAIN</small>
            <p>{project.domain.join(" / ")}</p>
          </div>
          <div>
            <small>TECHNOLOGY</small>
            <p>{project.stack.join(" / ")}</p>
          </div>
          <div>
            <small>STATUS</small>
            <p>{project.status}</p>
          </div>
        </section>

        {project.metrics && (
          <section className="case-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <small>{metric.label}</small>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </section>
        )}

        <section className="case-body">
          <aside>
            <span>THE BREAKDOWN</span>
            <p>A record of the problem, decisions, implementation, and measurable result.</p>
          </aside>
          <div className="case-prose">
            <Prose>{project.caseStudy}</Prose>
          </div>
        </section>

        {project.links?.length ? (
          <section className="case-links">
            <span>SEE IT IN THE WILD</span>
            <div>
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener">
                  {link.label} <b>↗</b>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <Link href={`/projects/${next.slug}`} className="case-next">
          <small>NEXT CASE / 0{((index + 1) % projects.length) + 1}</small>
          <span>{next.title}</span>
          <b>→</b>
        </Link>
      </article>
    </main>
  );
}
