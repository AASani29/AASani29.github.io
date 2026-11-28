"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { author } from "@/lib/content";

const nav = [
  { label: "Publications", href: "/publications/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "CV", href: "/cv/" },
];

export default function Masthead() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    pathname.replace(/\/$/, "") === href.replace(/\/$/, "");

  return (
    <header className="masthead">
      <nav className="masthead__inner" aria-label="Main">
        <Link href="/" className="masthead__title">
          {author.name}
        </Link>
        <button
          className="masthead__toggle"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`masthead__links${open ? " is-open" : ""}`}>
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={isActive(item.href) ? "active" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
