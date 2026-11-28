import Link from "next/link";
import HonorsList from "@/components/academic/HonorsList";
import PublicationEntry from "@/components/academic/PublicationEntry";
import { author, education, publications, researchInterests } from "@/lib/content";

export default function About() {
  const degree = education[0];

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
        , Bangladesh (CGPA 3.65/4.00, 2026). My research focuses on the reliability
        of large language models, in particular how to detect, measure, and
        categorize hallucinations, and on building evaluation resources for
        low-resource languages such as Bengali.
      </p>
      <p>
        I have co-authored five accepted papers at venues including{" "}
        <em>Findings of EACL</em>, <em>AACL-IJCNLP</em>, the <em>BioNLP</em> shared
        tasks at <em>ACL</em>, ICSCA (ACM), and ICCIT (IEEE), and I am co-first author
        on two of them. My undergraduate thesis, supervised by Tareque Mohmud
        Chowdhury, became BenHalluEval, the first dedicated hallucination benchmark
        for Bengali, accepted at AACL-IJCNLP 2026. Our system for the PsyDefDetect
        shared task at BioNLP 2026 placed 3rd on the all-class leaderboard.
      </p>
      <p>
        Alongside research, I worked at Intelligent Machines Limited (Oct 2025 – Aug
        2026), first as a software engineering intern and then as a part-time AI
        Engineer. I built a production RAG chatbot backend, trained and deployed
        YOLO-based detection models for a retail share-of-shelf system, and
        developed a field-force platform used by 600+ people for Unilever Bangladesh.
      </p>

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
        <li>
          <strong>{degree.degree}</strong>, {degree.school}, {degree.period}
          {degree.detail && <> &middot; {degree.detail}</>}
          <ul>
            <li>
              <em>Thesis:</em> {degree.thesis}
            </li>
            <li>
              <em>Supervisor:</em> {degree.supervisor}
            </li>
          </ul>
        </li>
      </ul>

      <h2>Selected Publications</h2>
      <p className="footnote">† Equal contribution (co-first authors).</p>
      {publications.slice(0, 3).map((p) => (
        <PublicationEntry key={p.title} pub={p} showAbstract={false} />
      ))}
      <p>
        <Link href="/publications/">See all publications &rarr;</Link>
      </p>

      <h2>Honors &amp; Awards</h2>
      <HonorsList />
    </article>
  );
}
