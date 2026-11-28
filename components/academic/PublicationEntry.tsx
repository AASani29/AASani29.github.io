import { Fragment } from "react";
import { selfNames, type Publication } from "@/lib/content";

export function AuthorList({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((a, i) => (
        <Fragment key={a}>
          {i > 0 && ", "}
          {selfNames.includes(a) ? <strong>{a}</strong> : a}
        </Fragment>
      ))}
    </>
  );
}

export default function PublicationEntry({
  pub,
  showAbstract = true,
}: {
  pub: Publication;
  showAbstract?: boolean;
}) {
  return (
    <article className="pub">
      <h3 className="pub__title">{pub.title}</h3>
      <p className="pub__authors">
        <AuthorList authors={pub.authors} />
      </p>
      <p className="pub__venue">
        Published in <em>{pub.venue}</em>, {pub.year}
        {pub.note && <span className="pub__note">{pub.note}</span>}
      </p>
      {showAbstract && <p className="pub__abstract">{pub.abstract}</p>}
      {pub.links && pub.links.length > 0 && (
        <p className="pub__links">
          {pub.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
              [{l.label}]
            </a>
          ))}
        </p>
      )}
    </article>
  );
}
