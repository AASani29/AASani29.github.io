import type { Metadata } from "next";
import { AuthorList } from "@/components/academic/PublicationEntry";
import {
  asset,
  author,
  certifications,
  education,
  experience,
  honors,
  publications,
  researchInterests,
  service,
  skills,
} from "@/lib/content";

export const metadata: Metadata = { title: "CV" };

export default function CV() {
  return (
    <article className="cv">
      <h1 className="page__title screen-only">CV</h1>
      <p className="screen-only">
        <a href={asset("/files/CV_Ahmed_Alfey_Sani.pdf")} download>
          Download CV (PDF)
        </a>
      </p>

      <header className="print-only cv__header">
        <h1>{author.name}</h1>
        <p>
          {author.location} &middot; {author.email}
          <br />
          Google Scholar: {author.links.scholar.replace(/&hl=en$/, "")}
          <br />
          GitHub: {author.links.github} &middot; Website: https://aasani29.github.io
        </p>
      </header>

      <h2>Research Interests</h2>
      <ul>
        {researchInterests.map((r) => (
          <li key={r.area}>
            <strong>{r.area}:</strong> {r.detail}
          </li>
        ))}
      </ul>

      <h2>Education</h2>
      <ul>
        {education.map((e) => (
          <li key={e.degree}>
            <strong>{e.degree}</strong>, {e.school}, {e.period}
            {e.detail && <> &middot; {e.detail}</>}
            {(e.thesis || e.supervisor) && (
              <ul>
                {e.thesis && (
                  <li>
                    <em>Thesis:</em> {e.thesis}
                  </li>
                )}
                {e.supervisor && (
                  <li>
                    <em>Supervisor:</em> {e.supervisor}
                  </li>
                )}
              </ul>
            )}
          </li>
        ))}
      </ul>

      <h2>Publications</h2>
      <p className="footnote">† Equal contribution (co-first authors).</p>
      <ol className="cv__pubs">
        {publications.map((p) => (
          <li key={p.title}>
            <AuthorList authors={p.authors} />. &ldquo;{p.title}.&rdquo;{" "}
            <em>{p.venue}</em>, {p.year}.{p.note && <> ({p.note})</>}
            {p.links?.[0] && (
              <>
                {" "}
                <a href={p.links[0].href} target="_blank" rel="noopener noreferrer">
                  [{p.links[0].label}]
                </a>
              </>
            )}
          </li>
        ))}
      </ol>

      <h2>Work Experience</h2>
      <ul>
        {experience.map((x) => (
          <li key={x.org + x.period}>
            <strong>
              <a href={x.href} target="_blank" rel="noopener noreferrer">
                {x.org}
              </a>
            </strong>
            , {x.location} &middot; {x.period}
            <br />
            <em>{x.role}</em>
            <ul>
              {x.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <h2>Honors &amp; Awards</h2>
      <ul>
        {honors.map((h) => (
          <li key={h.title}>
            {h.title}, <em>{h.event}</em> ({h.year})
          </li>
        ))}
      </ul>

      <h2>Leadership</h2>
      <ul>
        {service.map((s) => (
          <li key={s.role}>
            <strong>{s.role}</strong>,{" "}
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {s.org}
            </a>{" "}
            &middot; {s.period}
            <ul>
              <li>{s.detail}</li>
            </ul>
          </li>
        ))}
      </ul>

      <h2>Certifications</h2>
      <ul>
        {certifications.map((c) => (
          <li key={c.title}>
            <a href={c.href} target="_blank" rel="noopener noreferrer">
              {c.title}
            </a>
            , {c.issuer}, {c.year}
          </li>
        ))}
      </ul>

      <h2>Technical Skills</h2>
      <ul>
        {skills.map((s) => (
          <li key={s.group}>
            <strong>{s.group}:</strong> {s.items}
          </li>
        ))}
      </ul>

      <h2>References</h2>
      <p>Available upon request.</p>
    </article>
  );
}
