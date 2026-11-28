import type { Metadata } from "next";
import { asset, projects } from "@/lib/content";

export const metadata: Metadata = { title: "Portfolio" };

export default function Portfolio() {
  return (
    <article>
      <h1 className="page__title">Portfolio</h1>
      <p>Selected research and software projects.</p>

      <div className="projects">
        {projects.map((p) => (
          <section key={p.title} className="project">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(p.image)} alt="" className="project__thumb" loading="lazy" />
            <div>
              <h3 className="project__title">
                {p.title} <span className="project__year">({p.year})</span>
              </h3>
              <p>{p.summary}</p>
              {p.note && <p className="project__note">{p.note}</p>}
              <p className="project__meta">
                <span>{p.tech}</span>
              </p>
              <p className="pub__links">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    [Code]
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer">
                    [Demo]
                  </a>
                )}
              </p>
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
