import type { Metadata } from "next";
import PublicationEntry from "@/components/academic/PublicationEntry";
import { author, publications } from "@/lib/content";

export const metadata: Metadata = { title: "Publications" };

export default function Publications() {
  const years = Array.from(new Set(publications.map((p) => p.year))).sort(
    (a, b) => Number(b) - Number(a)
  );

  return (
    <article>
      <h1 className="page__title">Publications</h1>
      <p>
        You can also find my articles on{" "}
        <a href={author.links.scholar} target="_blank" rel="noopener noreferrer">
          my Google Scholar profile
        </a>
        .
      </p>
      <p className="footnote">† Equal contribution (co-first authors).</p>

      {years.map((year) => (
        <section key={year}>
          <h2>{year}</h2>
          {publications
            .filter((p) => p.year === year)
            .map((p) => (
              <PublicationEntry key={p.title} pub={p} />
            ))}
        </section>
      ))}
    </article>
  );
}
