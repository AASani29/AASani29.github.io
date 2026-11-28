import "./globals.css";
import type { Metadata } from "next";
import Masthead from "@/components/academic/Masthead";
import Sidebar from "@/components/academic/Sidebar";
import { author } from "@/lib/content";

// TODO: set this to your deployed domain so social share cards resolve correctly.
const SITE_URL = "https://ahmedalfeysani.com";

const description =
  "Academic homepage of Ahmed Alfey Sani, Software Engineer (B.Sc. SWE, Islamic University of Technology, 2026) researching LLM hallucination and NLP for low-resource languages. Seeking Master's and PhD opportunities.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: author.name, template: `%s | ${author.name}` },
  description,
  keywords: [
    "Ahmed Alfey Sani",
    "NLP",
    "Large Language Models",
    "Hallucination",
    "Bengali NLP",
    "Islamic University of Technology",
  ],
  authors: [{ name: author.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title: author.name,
    description,
    url: SITE_URL,
    siteName: author.name,
    type: "profile",
  },
  robots: { index: true, follow: true },
  themeColor: "#ffffff",
  viewport: { width: "device-width", initialScale: 1 },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Masthead />
        <div className="page-wrap">
          <Sidebar />
          <main id="main" className="page">
            {children}
          </main>
        </div>
        <footer className="site-footer">
          <p>
            &copy; {new Date().getFullYear()} {author.name}. Layout adapted from{" "}
            <a
              href="https://github.com/academicpages/academicpages.github.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              AcademicPages
            </a>
            .
          </p>
        </footer>
      </body>
    </html>
  );
}
