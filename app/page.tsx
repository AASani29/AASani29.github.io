import Link from "next/link";
import PublicationEntry from "@/components/academic/PublicationEntry";
import {
  author,
  education,
  honors,
  publications,
  researchInterests,
} from "@/lib/content";

export default function About() {
  return (
    <article>
      <h1 className="page__title">About me</h1>

      <p className="notice">
        I am actively looking for <strong>Master&apos;s and PhD opportunities</strong>{" "}
        in NLP and trustworthy LLMs. Please feel free to{" "}
        <a href={`mailto:${author.email}`}>reach out by email</a>.
      </p>
      <p>
        I am a Software Engineer with a B.Sc. in Software Engineering from the{" "}
        <a href="https://www.iutoic-dhaka.edu/" target="_blank" rel="noopener noreferrer">
          Islamic University of Technology (IUT)
        </a>
        , Bangladesh (2026). My research focuses on the reliability of large
        language models, in particular how to detect, measure, and categorize
        hallucinations, and on building evaluation resources for low-resource
        languages such as Bengali.
      </p>
      <p>
        I have co-authored five accepted papers at venues including{" "}
        <em>Findings of EACL</em>, <em>AACL-IJCNLP</em>, the <em>BioNLP</em> workshop at{" "}
        <em>ACL</em>, ICSCA, and ICCIT. These include BenHalluEval, the first dedicated
        hallucination benchmark for Bengali, and a stratified benchmark developed
        alongside an international competition with 222 participating teams. Our
        system for the PsyDefDetect shared task at BioNLP 2026 placed 3rd on the
        all-class leaderboard.
      </p>
      <p>
        Alongside research, I worked as an AI Engineer at Intelligent Machines
        Limited (Oct 2025 – Aug 2026), building production AI and software systems
        used by clients such as Unilever, bKash, and Olympic.
      </p>

      <h2>Research Interests</h2>
      <ul>
        {researchInterests.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      <h2>Education</h2>
      <ul>
        {education.slice(0, 1).map((e) => (
          <li key={e.degree}>
            <strong>{e.degree}</strong>, {e.school}, {e.period}
          </li>
        ))}
      </ul>

      <h2>Selected Publications</h2>
      {publications.slice(0, 3).map((p) => (
        <PublicationEntry key={p.title} pub={p} showAbstract={false} />
      ))}
      <p>
        <Link href="/publications/">See all publications &rarr;</Link>
      </p>

      <h2>Honors</h2>
      <ul>
        {honors.slice(0, 3).map((h) => (
          <li key={h.title}>
            {h.title}, <em>{h.event}</em> ({h.year})
          </li>
        ))}
      </ul>
    </article>
  );
}
