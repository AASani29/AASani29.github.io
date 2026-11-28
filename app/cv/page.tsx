import type { Metadata } from "next";
import { AuthorList } from "@/components/academic/PublicationEntry";
import {
  education,
  experience,
  honors,
  publications,
  service,
  skills,
} from "@/lib/content";

export const metadata: Metadata = { title: "CV" };

export default function CV() {
  return (
    <article className="cv">
      <h1 className="page__title">CV</h1>

      <h2>Education</h2>
      <ul>
        {education.map((e) => (
          <li key={e.degree}>
            <strong>{e.degree}</strong>, {e.school}, {e.period}
            {e.detail && <> &middot; {e.detail}</>}
          </li>
        ))}
      </ul>

      <h2>Publications</h2>
      <ol className="cv__pubs">
        {publications.map((p) => (
          <li key={p.title}>
            <AuthorList authors={p.authors} />. &ldquo;{p.title}.&rdquo;{" "}
            <em>{p.venue}</em>, {p.year}.{p.note && <> ({p.note})</>}
          </li>
        ))}
      </ol>

      <h2>Work Experience</h2>
      <ul>
        {experience.map((x) => (
          <li key={x.role + x.period}>
            <strong>{x.role}</strong>,{" "}
            <a href={x.href} target="_blank" rel="noopener noreferrer">
              {x.org}
            </a>
            , {x.location} &middot; {x.period}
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

      <h2>Service &amp; Leadership</h2>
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

      <h2>Skills</h2>
      <ul>
        {skills.map((s) => (
          <li key={s.group}>
            <strong>{s.group}:</strong> {s.items}
          </li>
        ))}
      </ul>
    </article>
  );
}
