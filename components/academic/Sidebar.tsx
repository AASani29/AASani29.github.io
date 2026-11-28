import {
  BookOpen,
  Building2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { asset, author } from "@/lib/content";

const items = [
  { Icon: MapPin, label: author.location },
  { Icon: Building2, label: author.employer },
  { Icon: Mail, label: "Email", href: `mailto:${author.email}` },
  { Icon: GraduationCap, label: "Google Scholar", href: author.links.scholar },
  { Icon: BookOpen, label: "ResearchGate", href: author.links.researchgate },
  { Icon: Github, label: "GitHub", href: author.links.github },
  { Icon: Linkedin, label: "LinkedIn", href: author.links.linkedin },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="author">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(author.avatar)}
          alt={author.name}
          className="author__avatar"
        />
        <div>
          <h3 className="author__name">{author.name}</h3>
          <p className="author__bio">{author.bio}</p>
        </div>
      </div>
      <ul className="author__links">
        {items.map(({ Icon, label, href }) => (
          <li key={label}>
            <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
            {href ? (
              <a
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {label}
              </a>
            ) : (
              <span>{label}</span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}
