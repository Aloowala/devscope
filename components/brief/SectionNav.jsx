"use client";
import { useEffect, useState } from "react";

export default function SectionNav({ sections }) {
  const [current, setCurrent] = useState(sections[0][0]);
  const ids = sections.map(([id]) => id).join(" ");
  useEffect(() => {
    // The section that crosses a line in the upper part of the screen is the current one.
    const watcher = new IntersectionObserver((seen) => seen.forEach((e) => e.isIntersecting && setCurrent(e.target.id)), {
      rootMargin: "-20% 0px -79% 0px",
    });
    ids.split(" ").forEach((id) => watcher.observe(document.getElementById(id)));
    return () => watcher.disconnect();
  }, [ids]);
  return (
    <nav aria-label="Sections" className="flex flex-wrap gap-2 lg:col-span-2 xl:sticky xl:top-6 xl:col-span-1 xl:flex-col xl:gap-1.5">
      {sections.map(([id, name, count]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={current === id ? "true" : undefined}
          className={`t-label flex min-h-11 items-center justify-between gap-2 border px-2.5 ${current === id ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}
        >
          {name}
          <span className={`font-medium ${current === id ? "" : "text-muted"}`}>{count}</span>
        </a>
      ))}
    </nav>
  );
}
