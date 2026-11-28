"use client";

import { useState } from "react";
import { honors } from "@/lib/content";

const INITIAL = 3;

export default function HonorsList() {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? honors : honors.slice(0, INITIAL);
  const hidden = honors.length - INITIAL;

  return (
    <>
      <ul>
        {shown.map((h) => (
          <li key={h.title}>
            {h.title}, <em>{h.event}</em> ({h.year})
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          className="text-button"
          aria-expanded={expanded}
          onClick={() => setExpanded((e) => !e)}
        >
          {expanded ? "Show less" : `Show ${hidden} more`}
        </button>
      )}
    </>
  );
}
